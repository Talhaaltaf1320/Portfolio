import Content from "../models/Content.js";

export async function getContent(_req, res) {
  const content = await Content.find();
  const output = content.reduce((acc, item) => ({ ...acc, [item.key]: item.value }), {});
  res.json(output);
}

export async function upsertContent(req, res) {
  const doc = await Content.findOneAndUpdate(
    { key: req.params.key },
    { key: req.params.key, value: req.body.value },
    { upsert: true, new: true }
  );
  res.json(doc);
}
