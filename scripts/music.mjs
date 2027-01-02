import {readdirSync} from 'node:fs';
import {join, extname} from 'node:path';
import {fileURLToPath} from 'node:url';

const folder = fileURLToPath(new URL('../assets/music/', import.meta.url));
const types = {'.mp3':'audio/mpeg', '.m4a':'audio/mp4', '.wav':'audio/wav', '.aac':'audio/aac'};
export function getMusic(directory = folder) {
  const tracks = readdirSync(directory,{withFileTypes:true}).filter(file =>
    file.isFile() && !file.name.startsWith('.') && types[extname(file.name).toLowerCase()]);
  if (tracks.length !== 1) return null;
  const name = tracks[0].name;
  return {path:join(directory,name),url:'assets/music/'+encodeURIComponent(name),type:types[extname(name).toLowerCase()]};
}
export function withMusic(html, url) {
  if (!url) return html;
  return html.replace('<audio id="soundtrack"', () => '<audio id="soundtrack" src="'+url+'"');
}
