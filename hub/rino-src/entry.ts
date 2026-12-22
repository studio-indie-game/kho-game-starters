import { loadRinoPlayer } from "./player";
(window as unknown as { RINO: unknown }).RINO = { load: loadRinoPlayer };
