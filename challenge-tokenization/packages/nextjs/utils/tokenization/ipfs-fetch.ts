import { getNFTMetadataFromIPFS } from "./ipfs";
import nftsMetadata from "./nftsMetadata";

// A static export (GitHub Pages) has no API routes. Reads go straight to the IPFS proxy, and minting uses
// the CIDs of the six collectibles, pinned beforehand in the same order as nftsMetadata.
const isStaticExport = process.env.NEXT_PUBLIC_IPFS_BUILD === "true";
const PINNED_CIDS = [
  "QmfVMAmNM1kDEBYrC2TPzQDoCRFH6F5tE1e9Mr4FkkR5Xr",
  "QmVHi3c4qkZcH3cJynzDXRm5n7dzc9R9TUtUcfnWQvhdcw",
  "QmcvcUaKf6JyCXhLD1by6hJXNruPQGs3kkLg2W1xr7nF1j",
  "QmZUaKqR7Sd2iJHABbRmAN94nKqEjjj9GdM1LR66UDKUhe",
  "QmW95YgCMVFSfA4G6tNP86BnkTBVkQBY6bUYYb8Cqtpr6m",
  "QmWncWK3cherDbRgkzzqZRfxAaShti29MTEMpFUmEcysXi",
];

const getPinnedCid = async (metadata: object) => {
  const index = nftsMetadata.findIndex(item => JSON.stringify(item) === JSON.stringify(metadata));
  if (index === -1) throw new Error("Uploading custom JSON needs the app server (yarn start)");
  return { path: PINNED_CIDS[index] };
};

const fetchFromApi = async ({ path, method, body }: { path: string; method: string; body?: object }) => {
  const response = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  // A non-JSON answer must not hide the status code
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error ?? `Request failed: ${response.status}`);
  return data;
};

export const addToIPFS = (yourJSON: object) =>
  isStaticExport ? getPinnedCid(yourJSON) : fetchFromApi({ path: "/api/ipfs/add", method: "Post", body: yourJSON });

export const getMetadataFromIPFS = (ipfsHash: string) =>
  isStaticExport
    ? getNFTMetadataFromIPFS(ipfsHash)
    : fetchFromApi({ path: "/api/ipfs/get-metadata", method: "Post", body: { ipfsHash } });
