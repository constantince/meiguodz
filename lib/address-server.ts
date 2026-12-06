import {
  US_STATES,
  TAX_FREE_STATES,
  generateAddress,
  type GeneratedAddress,
  type AddressMode,
  type AddressRegion,
} from "./address-data";

import { parseRandomUserToIdentity, type VirtualIdentity } from "./identity-data";
import {
  enrichIdentityWithNativeName,
  generateRegionalIdentityFallback,
} from "./regional-identity";
import {
  RANDOM_USER_REGION_META,
  pickRegionalAddressSample,
} from "./regional-virtual-meta";
import { attachAddressLocaleGuide } from "./address-locale-guide";
import {
  pickPresetAddressSample,
  resolvePopularCity,
} from "./popular-cities";
import { resolveRegionalSubdivision } from "./region-subdivisions";
import type { RegionalAddressSample } from "./regional-virtual-meta";
import { fetchWithTimeout } from "./fetch-with-timeout";

const applyRegionalSubdivision = (
  region: Exclude<AddressRegion, "us">,
  stateName: string
): { state: string; stateCode: string } => {
  const subdivision = resolveRegionalSubdivision(region, stateName);
  return {
    state: stateName.trim() || subdivision.labelEn,
    stateCode: subdivision.code,
  };
};

const buildAddressFromRegionalSample = (
  region: Exclude<AddressRegion, "us">,
  sample: RegionalAddressSample
): GeneratedAddress => {
  const meta = RANDOM_USER_REGION_META[region];
  const { state, stateCode } = applyRegionalSubdivision(region, sample.state);
  const parts = [
    sample.street,
    sample.city,
    state,
    sample.zipCode,
    meta.countryName,
  ].filter(Boolean);

  return attachAddressLocaleGuide(region, {
    street: sample.street,
    city: sample.city,
    state,
    stateCode,
    zipCode: sample.zipCode,
    fullAddress: parts.join(", "),
    isReal: false,
    countryCode: meta.countryCode,
  });
};

const buildRegionalAddressFromSample = (
  region: Exclude<AddressRegion, "us">,
  sample?: RegionalAddressSample
): { address: GeneratedAddress; identity: VirtualIdentity } => {
  const meta = RANDOM_USER_REGION_META[region];
  const picked = sample ?? pickRegionalAddressSample(meta.samples);
  return {
    address: buildAddressFromRegionalSample(region, picked),
    identity: generateRegionalIdentityFallback(region),
  };
};

const usAddressFromPreset = (
  sample: RegionalAddressSample,
  stateCodeHint?: string
): GeneratedAddress => {
  const stateObj =
    US_STATES.find((s) => s.value === stateCodeHint) ??
    US_STATES.find(
      (s) => s.label.toLowerCase() === sample.state.toLowerCase()
    );
  const finalStateCode = stateObj?.value ?? stateCodeHint ?? "NY";
  const stateName = stateObj?.label ?? sample.state;
  return {
    street: sample.street,
    city: sample.city,
    state: stateName,
    stateCode: finalStateCode,
    zipCode: sample.zipCode,
    fullAddress: `${sample.street}, ${sample.city}, ${stateName} ${sample.zipCode}, United States`,
    isReal: false,
  };
};

/**
 * 多国虚拟地址 + 身份（同一条 randomuser 数据）。
 * 注意：randomuser.me 英国需使用 nat=gb；nat=uk 会错误返回美国数据。
 */
export async function generateRegionalVirtualBundle(
  region: Exclude<AddressRegion, "us">,
  options?: { cityId?: string }
): Promise<{
  address: GeneratedAddress;
  identity: VirtualIdentity;
}> {
  const meta = RANDOM_USER_REGION_META[region];
  const cityPreset = resolvePopularCity(region, options?.cityId);
  const localFallback = (sample?: RegionalAddressSample) =>
    buildRegionalAddressFromSample(region, sample);

  const identityFromRandomUser = async (): Promise<VirtualIdentity | null> => {
    if (!meta.randomUserNat) return null;
    try {
      const response = await fetchWithTimeout(
        `https://randomuser.me/api/?nat=${meta.randomUserNat}&results=1`,
        { next: { revalidate: 0 } }
      );
      if (!response.ok) return null;
      const data = await response.json();
      const user = data.results?.[0];
      if (!user) return null;
      return enrichIdentityWithNativeName(region, parseRandomUserToIdentity(user));
    } catch {
      return null;
    }
  };

  if (cityPreset) {
    const sample = pickPresetAddressSample(cityPreset);
    const bundle = localFallback(sample);
    const identity = (await identityFromRandomUser()) ?? bundle.identity;
    return { address: bundle.address, identity };
  }

  if (!meta.randomUserNat) {
    return localFallback();
  }

  try {
    const response = await fetchWithTimeout(
      `https://randomuser.me/api/?nat=${meta.randomUserNat}&results=1`,
      { next: { revalidate: 0 } }
    );
    if (!response.ok) return localFallback();

    const data = await response.json();
    const user = data.results?.[0];
    if (!user?.location) return localFallback();

    const location = user.location;
    const num = location.street?.number ?? "";
    const streetName = location.street?.name ?? "";
    const street =
      [String(num).trim(), String(streetName).trim()]
        .filter(Boolean)
        .join(" ")
        .trim() || pickRegionalAddressSample(meta.samples).street;
    const city =
      String(location.city ?? "").trim() ||
      pickRegionalAddressSample(meta.samples).city;
    const rawState =
      String(location.state ?? "").trim() ||
      pickRegionalAddressSample(meta.samples).state;
    const { state, stateCode } = applyRegionalSubdivision(region, rawState);
    const postcode = String(location.postcode ?? "").trim();
    const parts = [street, city, state, postcode, meta.countryName].filter(
      Boolean
    );
    const fullAddress = parts.join(", ");

    return {
      address: attachAddressLocaleGuide(region, {
        street,
        city,
        state: state || "—",
        stateCode,
        zipCode: postcode,
        fullAddress,
        isReal: false,
        countryCode: meta.countryCode,
      }),
      identity: enrichIdentityWithNativeName(
        region,
        parseRandomUserToIdentity(user)
      ),
    };
  } catch {
    return localFallback();
  }
}

export const generateUkVirtualBundle = () => generateRegionalVirtualBundle("gb");

/**
 * Server-side virtual address generation (fetch from randomuser.me)
 */
export async function generateVirtualAddressServer(
  stateCode?: string,
  taxFreeOnly?: boolean,
  cityId?: string
): Promise<GeneratedAddress> {
  const cityPreset = resolvePopularCity("us", cityId);
  const effectiveState = cityPreset?.usStateCode ?? stateCode;

  if (cityPreset) {
    try {
      const response = await fetchWithTimeout(
        "https://randomuser.me/api/?nat=us&results=80",
        { next: { revalidate: 0 } }
      );
      if (response.ok) {
        const data = await response.json();
        const results = data.results || [];
        const cityMatchers =
          cityPreset.matchCityNames?.map((name) => name.toLowerCase()) ?? [];
        const stateLabel = US_STATES.find(
          (s) => s.value === effectiveState
        )?.label.toLowerCase();
        const matched = results.find(
          (r: { location: { city: string; state: string } }) => {
            const cityName = String(r.location.city ?? "").toLowerCase();
            const matchesCity =
              cityMatchers.length === 0 ||
              cityMatchers.some((token) => cityName.includes(token));
            const matchesState =
              !stateLabel ||
              String(r.location.state ?? "").toLowerCase() === stateLabel;
            return matchesCity && matchesState;
          }
        );
        if (matched?.location) {
          const location = matched.location;
          const stateName = location.state;
          const stateObj = US_STATES.find(
            (s) => s.label.toLowerCase() === stateName.toLowerCase()
          );
          const finalStateCode = stateObj?.value ?? effectiveState ?? "CA";
          return {
            street: `${location.street.number} ${location.street.name}`,
            city: location.city,
            state: stateName,
            stateCode: finalStateCode,
            zipCode: String(location.postcode),
            fullAddress: `${location.street.number} ${location.street.name}, ${location.city}, ${stateName} ${location.postcode}, United States`,
            isReal: false,
          };
        }
      }
    } catch {
      // preset fallback below
    }
    return usAddressFromPreset(
      pickPresetAddressSample(cityPreset),
      cityPreset.usStateCode
    );
  }

  try {
    const resultsCount = effectiveState ? 50 : 1;
    const response = await fetchWithTimeout(
      `https://randomuser.me/api/?nat=us&results=${resultsCount}`,
      { next: { revalidate: 0 } }
    );

    if (!response.ok) {
      return generateAddress("virtual", effectiveState, taxFreeOnly);
    }

    const data = await response.json();
    const results = data.results || [];

    let result: (typeof results)[0] | null = null;

    if (effectiveState) {
      const targetStateLabel = US_STATES.find(
        (s) => s.value === effectiveState
      )?.label.toLowerCase();
      if (targetStateLabel) {
        result = results.find(
          (r: { location: { state: string } }) =>
            r.location.state.toLowerCase() === targetStateLabel
        ) ?? null;
      }
    } else if (taxFreeOnly) {
      result =
        results.find((r: { location: { state: string } }) => {
          const stateName = r.location.state.toLowerCase();
          const stateObj = US_STATES.find(
            (s) => s.label.toLowerCase() === stateName
          );
          return stateObj && TAX_FREE_STATES.includes(stateObj.value);
        }) ?? null;
    } else {
      result = results[0] ?? null;
    }

    if (result) {
      const location = result.location;
      const stateName = location.state;
      const stateObj = US_STATES.find(
        (s) => s.label.toLowerCase() === stateName.toLowerCase()
      );
      const finalStateCode = stateObj ? stateObj.value : "CA";

      return {
        street: `${location.street.number} ${location.street.name}`,
        city: location.city,
        state: stateName,
        stateCode: finalStateCode,
        zipCode: String(location.postcode),
        fullAddress: `${location.street.number} ${location.street.name}, ${location.city}, ${stateName} ${location.postcode}, United States`,
        isReal: false,
      };
    }
  } catch {
    // Fallback to local
  }
  return generateAddress("virtual", effectiveState, taxFreeOnly);
}

/**
 * Server-side real address generation (query DB)
 */
export async function generateRealAddressServer(
  stateCode?: string,
  taxFreeOnly?: boolean
): Promise<GeneratedAddress> {
  let targetState = stateCode;

  if (!targetState) {
    if (taxFreeOnly) {
      targetState =
        TAX_FREE_STATES[
          Math.floor(Math.random() * TAX_FREE_STATES.length)
        ];
    } else {
      targetState =
        US_STATES[Math.floor(Math.random() * US_STATES.length)].value;
    }
  }

  function getDatabaseUrl(): string | null {
    const keys = [
      "meiguodz_DATABASE_URL",
      "DATABASE_URL",
      "meiguodz_POSTGRES_URL",
      "POSTGRES_URL",
    ];
    for (const key of keys) {
      const v = process.env[key];
      if (v && typeof v === "string" && v.startsWith("postgresql://"))
        return v;
    }
    return null;
  }

  try {
    const databaseUrl = getDatabaseUrl();
    if (databaseUrl) {
      const { neon } = await import("@neondatabase/serverless");
      const sql = neon(databaseUrl);
      const stateCode = targetState.toUpperCase().trim();
      const rows = await sql`
        SELECT country, state, city, street, address
        FROM addresses
        WHERE state = ${stateCode}
        ORDER BY RANDOM()
        LIMIT 1
      `;

      if (rows.length > 0) {
        const row = rows[0];
        const zipMatch = String(row.address || "").match(/\b\d{5}(?:-\d{4})?\b/);
        const zipCode = zipMatch ? zipMatch[0] : "";
        const stateObj = US_STATES.find((s) => s.value === row.state);
        const stateName = stateObj ? stateObj.label : String(row.state);

        return {
          street: String(row.street || ""),
          city: String(row.city || ""),
          state: stateName,
          stateCode: String(row.state || ""),
          zipCode,
          fullAddress: String(row.address || ""),
          isReal: true,
        };
      }
    }
  } catch {
    // Fallback to local
  }

  return generateAddress("real", targetState, taxFreeOnly);
}

export async function generateAddressServer(
  mode: AddressMode,
  stateCode?: string,
  taxFreeOnly?: boolean
): Promise<GeneratedAddress> {
  return mode === "real"
    ? generateRealAddressServer(stateCode, taxFreeOnly)
    : generateVirtualAddressServer(stateCode, taxFreeOnly);
}