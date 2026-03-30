import fs from 'fs';

const wishes = JSON.parse(fs.readFileSync('padlet_wishes.json', 'utf-8'));
if (wishes.length > 0) {
  console.log(Object.keys(wishes[0]));
  console.log(wishes[0]);
}
