let MATCHES = [
  { id: "MX-1042", game: "Fortnite", stake: 10, mode: "1v1", region: "EU", host: "NeoFox", platform: "PS5", status: "Open", startIn: "10 min" },
  { id: "MX-1043", game: "Call of Duty", stake: 25, mode: "1v1", region: "NA", host: "MobaQueen", platform: "Mobile", status: "Open", startIn: "Now" },
  { id: "MX-1044", game: "EA FC 25", stake: 5, mode: "1v1", region: "AF", host: "ClutchCat", platform: "Switch", status: "Open", startIn: "5 min" },
  { id: "MX-1045", game: "eFootball 25", stake: 15, mode: "1v1", region: "EU", host: "AimBotNot", platform: "PC", status: "Open", startIn: "15 min" },
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({ matches: MATCHES });
  } else if (req.method === 'POST') {
    const { game, stake, mode, platform, region, host, notes } = req.body || {};
    const id = `MX-${Math.floor(1000 + Math.random() * 9000)}`;
    const newMatch = { id, game, stake: Number(stake||0), mode: mode||'1v1', platform: platform||'PC', region: region||'NA', host: host||'Anon', status: 'Open', startIn: 'Now', notes: notes||'' };
    MATCHES.unshift(newMatch);
    res.status(201).json({ match: newMatch });
  } else {
    res.setHeader('Allow', ['GET','POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
