import {
  US_STATES,
  TAX_FREE_STATES,
  generateAddress,
  type GeneratedAddress,
  type AddressMode,
  type AddressRegion,
  type AddressCountryCode,
} from "./address-data";

import {
  generateVirtualIdentityFallback,
  parseRandomUserToIdentity,
  type VirtualIdentity,
} from "./identity-data";

const RANDOM_USER_REGION_META: Record<
  Exclude<AddressRegion, "us">,
  {
    nat: string;
    countryCode: AddressCountryCode;
    countryName: string;
    fallback: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
    };
  }
> = {
  gb: {
    nat: "gb",
    countryCode: "GB",
    countryName: "United Kingdom",
    fallback: {
      street: "10 Downing Street",
      city: "London",
      state: "Greater London",
      zipCode: "SW1A 2AA",
    },
  },
  ca: {
    nat: "ca",
    countryCode: "CA",
    countryName: "Canada",
    fallback: {
      street: "111 Wellington Street",
      city: "Ottawa",
      state: "Ontario",
      zipCode: "K1A 0A6",
    },
  },
  au: {
    nat: "au",
    countryCode: "AU",
    countryName: "Australia",
    fallback: {
      street: "1 Macquarie Street",
      city: "Sydney",
      state: "New South Wales",
      zipCode: "2000",
    },
  },
  de: {
    nat: "de",
    countryCode: "DE",
    countryName: "Germany",
    fallback: {
      street: "Pariser Platz 1",
      city: "Berlin",
      state: "Berlin",
      zipCode: "10117",
    },
  },
  fr: {
    nat: "fr",
    countryCode: "FR",
    countryName: "France",
    fallback: {
      street: "55 Rue du Faubourg Saint-Honore",
      city: "Paris",
      state: "Ile-de-France",
      zipCode: "75008",
    },
  },
  nl: {
    nat: "nl",
    countryCode: "NL",
    countryName: "Netherlands",
    fallback: {
      street: "Dam 1",
      city: "Amsterdam",
      state: "Noord-Holland",
      zipCode: "1012 JS",
    },
  },
  es: {
    nat: "es",
    countryCode: "ES",
    countryName: "Spain",
    fallback: {
      street: "Plaza Mayor 1",
      city: "Madrid",
      state: "Comunidad de Madrid",
      zipCode: "28012",
    },
  },
};

/**
 * 多国虚拟地址 + 身份（同一条 randomuser 数据）。
 * 注意：randomuser.me 英国需使用 nat=gb；nat=uk 会错误返回美国数据。
 */
export async function generateRegionalVirtualBundle(
  region: Exclude<AddressRegion, "us">
): Promise<{
  address: GeneratedAddress;
  identity: VirtualIdentity;
}> {
  const meta = RANDOM_USER_REGION_META[region];
  const fallback = (): { address: GeneratedAddress; identity: VirtualIdentity } => ({
    address: {
      street: meta.fallback.street,
      city: meta.fallback.city,
      state: meta.fallback.state,
      stateCode: meta.countryCode,
      zipCode: meta.fallback.zipCode,
      fullAddress: `${meta.fallback.street}, ${meta.fallback.city}, ${meta.fallback.state} ${meta.fallback.zipCode}, ${meta.countryName}`,
      isReal: false,
      countryCode: meta.countryCode,
    },
    identity: generateVirtualIdentityFallback(),
  });

  try {
    const response = await fetch(
      `https://randomuser.me/api/?nat=${meta.nat}&results=1`,
      { next: { revalidate: 0 } }
    );
    if (!response.ok) return fallback();

    const data = await response.json();
    const user = data.results?.[0];
    if (!user?.location) return fallback();

    const location = user.location;
    const num = location.street?.number ?? "";
    const streetName = location.street?.name ?? "";
    const street =
      [String(num).trim(), String(streetName).trim()]
        .filter(Boolean)
        .join(" ")
        .trim() || "High Street";
    const city = String(location.city ?? "London").trim();
    const county = String(location.state ?? "").trim();
    const postcode = String(location.postcode ?? "").trim();
    const parts = [street, city, county, postcode, meta.countryName].filter(
      Boolean
    );
    const fullAddress = parts.join(", ");

    return {
      address: {
        street,
        city,
        state: county || "—",
        stateCode: meta.countryCode,
        zipCode: postcode,
        fullAddress,
        isReal: false,
        countryCode: meta.countryCode,
      },
      identity: parseRandomUserToIdentity(user),
    };
  } catch {
    return fallback();
  }
}

export const generateUkVirtualBundle = () => generateRegionalVirtualBundle("gb");

/**
 * Server-side virtual address generation (fetch from randomuser.me)
 */
export async function generateVirtualAddressServer(
  stateCode?: string,
  taxFreeOnly?: boolean
): Promise<GeneratedAddress> {
  try {
    const resultsCount = stateCode ? 50 : 1;
    const response = await fetch(
      `https://randomuser.me/api/?nat=us&results=${resultsCount}`,
      { next: { revalidate: 0 } }
    );

    if (!response.ok) return generateAddress("virtual", stateCode, taxFreeOnly);

    const data = await response.json();
    const results = data.results || [];

    let result: (typeof results)[0] | null = null;

    if (stateCode) {
      const targetStateLabel = US_STATES.find(
        (s) => s.value === stateCode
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
  return generateAddress("virtual", stateCode, taxFreeOnly);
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
