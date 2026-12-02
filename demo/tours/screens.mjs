// Stills for the README, on the repo that demo/rings.sh builds. Run it with
// record.mjs like a tour; it saves demo/screens/*.png.
export default async function ({ sleep, keys, type, press, caption, hidePointer, boxAt, click, hover, shot }) {
  await caption("");
  await keys("SPC v p", 220);
  await sleep(1500);
  await hover(await boxAt("Install snapshot RPC"));
  await hidePointer();
  await sleep(900);
  await shot("rings-path");

  await click(await boxAt("Log matching"));
  await hidePointer();
  await keys("T", 300);
  await sleep(1800);
  await shot("critical-path");

  await keys("SPC v $", 220);
  await sleep(1800);
  await shot("tokens");

  await keys("SPC v x", 220);
  await keys("g g", 220);
  await sleep(1500);
  await shot("matrix");

  await keys("SPC t", 300);
  await type("solarized light", 40);
  await press("Enter");
  await keys("SPC v p", 220);
  await sleep(1500);
  await hover(await boxAt("Rolling deploys"));
  await hidePointer();
  await sleep(900);
  await shot("rings-light");
}
