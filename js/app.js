import { ContentManager } from "./content.js";
import { UI } from "./ui.js";

const manager = new ContentManager();
const ui = new UI(manager);

ui.init();