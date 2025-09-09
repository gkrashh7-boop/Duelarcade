const PLAYERS = [
  { id: 1, tag: "NeoFox", platform: "PS5", skill: 86 },
  { id: 2, tag: "MobaQueen", platform: "Mobile", skill: 92 },
  { id: 3, tag: "RiftKing", platform: "Xbox", skill: 78 },
];

export default function handler(req, res) {
  res.status(200).json({ players: PLAYERS });
}
