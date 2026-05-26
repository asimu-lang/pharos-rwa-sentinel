const CENTRIFUGE_GRAPHQL_URL = "https://api.centrifuge.io";

type GraphQLError = {
  message: string;
};

type GraphQLResponse<TData> = {
  data?: TData;
  errors?: GraphQLError[];
};

export type CentrifugePool = {
  id: string;
  name: string | null;
};

type PoolsQueryData = {
  pools: {
    items: CentrifugePool[];
  };
};

const LIST_POOLS_QUERY = `
  query {
    pools {
      items {
        id
        name
      }
    }
  }
`;

export async function listCentrifugePools(): Promise<CentrifugePool[]> {
  const response = await fetch(CENTRIFUGE_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      query: LIST_POOLS_QUERY
    })
  });

  if (!response.ok) {
    throw new Error(
      `Centrifuge GraphQL request failed with status ${response.status}.`
    );
  }

  const result = (await response.json()) as GraphQLResponse<PoolsQueryData>;

  if (result.errors && result.errors.length > 0) {
    const messages = result.errors.map((error) => error.message).join("; ");
    throw new Error(`Centrifuge GraphQL returned errors: ${messages}`);
  }

  if (!result.data || !Array.isArray(result.data.pools.items)) {
    throw new Error("Centrifuge GraphQL response did not include pools data.");
  }

  return result.data.pools.items;
}
