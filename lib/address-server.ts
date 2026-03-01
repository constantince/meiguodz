import {
  US_STATES,
  TAX_FREE_STATES,
  generateAddress,
  type GeneratedAddress,
  type AddressMode,
} from "./address-data";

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
