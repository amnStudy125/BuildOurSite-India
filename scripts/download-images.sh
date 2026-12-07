#!/usr/bin/env bash
# Downloads the 23 generated images, then imports them into the site.
#
#   bash scripts/download-images.sh
#
# Run from the repo root. Downloads to ./.image-downloads (gitignored),
# then runs import-images.py which crops, converts to WebP and files
# everything into public/assets/imgs/bos/.

set -euo pipefail

DIR=".image-downloads"
BASE="https://d8j0ntlcm91z4.cloudfront.net/user_3L9AYHjRDoPnJGO9217wNJf5VcX"

mkdir -p "$DIR"

URLS=(
  "hf_20261114_123704_10f462f5-d87a-471f-ab0e-616511df2f46.png"
  "hf_20261103_045018_97781aba-48d3-438a-92a2-485773bbf73f.png"
  "hf_20261103_045017_50d140e9-f051-469d-9a19-86344379d223.png"
  "hf_20261103_045120_4396e2a1-49a2-4e69-a5f9-db0bccf7ebc6.png"
  "hf_20261103_045018_a3054325-43f3-4527-b8d2-1b71b25c26d0.png"
  "hf_20261103_045213_f9798635-604b-4c23-abd6-f775de12bfe7.png"
  "hf_20261103_045018_f58509e5-1b19-4e5f-b414-a0dd9e456582.png"
  "hf_20261103_045120_2f1c366c-9afb-468f-925e-4eef35dc7ce2.png"
  "hf_20261103_045120_cb1fb7fc-b139-4673-b879-ba3d1c64053e.png"
  "hf_20261103_045212_8fa56d2f-2007-4d18-b4b3-59c34c63785b.png"
  "hf_20261103_045121_0b18f819-70c8-4b3a-ba93-9c7a4cec399d.png"
  "hf_20261103_045212_78870eb6-1bce-4c4c-a9b9-e4dfb7198860.png"
  "hf_20261103_045213_a13a759e-b8df-4470-a6ff-5a3cf26ff311.png"
  "hf_20261103_044743_210e2678-9dfa-4e9d-8dee-4bc7efad79ff.png"
  "hf_20261103_045305_3c0cb46a-ce9d-43fb-adbd-534805dd9bc8.png"
  "hf_20261103_052218_b8d35520-3991-43c7-bc96-d359c70e499f.png"
  "hf_20261103_045302_e4d428e7-a481-445e-8124-a67ebbd5e7f7.png"
  "hf_20261103_045302_98b49bc3-1196-4662-8035-f397013fac08.png"
  "hf_20261103_045352_f366b4ef-5de9-4d0d-9966-415b51d55e53.png"
  "hf_20261103_045353_9daa7dea-d9d0-4689-98a1-1cb5483fc69f.png"
  "hf_20261103_045353_de00885b-b974-40d2-b411-baa88a05c067.png"
  "hf_20261103_045353_c8c8cdf8-b2a4-4a40-991b-d7faceecca8a.png"
  "hf_20261103_045446_a36c0f97-e3bf-4134-84cd-58cb5f4a99e6.png"
  "hf_20261114_135626_1bf311ad-e3cc-46ae-85df-39b345bb3a47.png"
  "hf_20261114_135625_fedeb087-b3fd-47df-a0d4-ec95924f7984.png"
  "hf_20261114_135627_fa48e911-54a6-44a4-9d57-57ae3bc7e877.png"
  "hf_20261114_135625_c546ec5c-87a0-47c8-9f07-f019624cd866.png"
  "hf_20261114_135925_98d6df42-7c0a-467a-b4c7-3b612246e98d.png"
)

echo "Downloading ${#URLS[@]} images to $DIR …"
ok=0
for f in "${URLS[@]}"; do
  if [ -s "$DIR/$f" ]; then
    echo "  · already have $f"
    ok=$((ok+1))
    continue
  fi
  if curl -fsSL -o "$DIR/$f" "$BASE/$f"; then
    echo "  ✓ $f"
    ok=$((ok+1))
  else
    echo "  ✗ FAILED $f"
    rm -f "$DIR/$f"
  fi
done

echo
echo "$ok/${#URLS[@]} downloaded."

if [ "$ok" -eq 0 ]; then
  echo "Nothing downloaded — the links may have expired. Re-download from the Higgsfield gallery instead."
  exit 1
fi

echo
echo "Importing …"
python3 scripts/import-images.py "$DIR"
