export default async function ({ sleep, keys, run }) {
  const v = async (js) => (await run(js)).result.result.value;
  await run(`[...document.querySelectorAll('.col')].find(c=>c.querySelector('.colname').textContent==='Ready').querySelector('.card').click()`);
  await sleep(500);
  console.log("sel", await v(`document.querySelector('.card.current .id')?.textContent`), "mode", await v(`document.querySelector('.bar')?.textContent.slice(0,60)`));
  await keys("L", 200);
  await sleep(600);
  console.log("flash", await v(`document.querySelector('.flash')?.textContent`), "pending", await v(`document.querySelector('.whichkey')?.textContent`));
}
