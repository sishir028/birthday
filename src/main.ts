import "./film.css";
import { Air, Sky } from "./atmosphere";
import { clock } from "./motion";
import { sound } from "./sound";
import { credits, Cue, get, loadFonts, notice, setupStage } from "./stage";
import { Table } from "./table/table";
import { Letter } from "./post/letter";
import { preparePaper } from "./post/paper";
import { finale, prepareVideo } from "./garden";

async function celebrate() {
  if (!Number.isFinite(birthday.speed) || birthday.speed <= 0 ||
      birthday.timing.creditTravel === 0 ||
      Object.values(birthday.timing).some(value => !Number.isFinite(value) || value < 0)) {
    throw new Error("Use positive speed and creditTravel values and nonnegative times in birthday.config.js.");
  }
  setupStage();
  sound.listen();
  const sky = new Sky(), air = new Air(), cue = new Cue();
  const table = new Table(sky, air, cue);
  const film = prepareVideo();
  const ready = Promise.all([table.warmUp(), loadFonts()]);
  preparePaper();
  await ready;
  const stopSky = clock.onFrame(sky.draw);
  clock.onFrame(air.draw);
  clock.start();
  await credits(value => { sky.dust = value; });
  await table.play();
  stopSky();
  sky.layer.remove();
  get("table").remove();
  const letter = new Letter(cue, air);
  const stopLetter = await letter.play();
  await finale(film, () => {
    stopLetter();
    get("post").remove();
    air.layer.remove();
  });
  clock.stop();
}

celebrate().catch(error => {
  console.error(error);
  notice(error instanceof Error ? error.message : "The film could not start in this browser.");
});
