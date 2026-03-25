const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'GUIA_DE_ESTUDIO.md');
const content = fs.readFileSync(filePath, 'utf8');

const sections = content.split('## ').slice(1);

function generateId(prefix, index) {
  return `5f1a2b3c${prefix}${index.toString(16).padStart(14, '0')}`;
}

const boardId = "5f1a2b3c4d5e6f7a8b9c0d1e";
const listBacklogId = "5f1a2b3c0000000000000001";
const listDoneId = "5f1a2b3c0000000000000002";

const trelloData = {
  "id": boardId,
  "name": "Roadmap TypeScript",
  "desc": "Plan de estudio generado desde GUIA_DE_ESTUDIO.md",
  "closed": false,
  "idOrganization": "61792c2638b68377cc610282", // From your example
  "prefs": {
    "permissionLevel": "private",
    "background": "blue",
    "canBePublic": false,
    "canBeEnterprise": false,
    "canBeOrg": true,
    "canBePrivate": true,
    "canInvite": true
  },
  "labels": [
    { "id": "5f1a2b3c1111111111111111", "name": "Básico", "color": "blue", "idBoard": boardId },
    { "id": "5f1a2b3c2222222222222222", "name": "Intermedio", "color": "yellow", "idBoard": boardId },
    { "id": "5f1a2b3c3333333333333333", "name": "Avanzado", "color": "red", "idBoard": boardId }
  ],
  "lists": [
    { "id": listBacklogId, "name": "Por Aprender", "closed": false, "idBoard": boardId, "pos": 16384 },
    { "id": listDoneId, "name": "Completado", "closed": false, "idBoard": boardId, "pos": 32768 }
  ],
  "cards": [],
  "checklists": [],
  "members": [],
  "memberships": [],
  "actions": [],
  "pluginData": []
};

sections.forEach((section, index) => {
  const lines = section.split(/\r?\n/);
  const title = lines[0].trim();
  const folderName = title;
  
  const descLine = lines.find(l => l.includes('**Objetivo**:'));
  const temasLine = lines.find(l => l.includes('**Temas**:'));

  const desc = descLine ? descLine.replace('- **Objetivo**:', '').trim() : '';
  const temasRaw = temasLine 
    ? temasLine.replace('- **Temas**:', '').trim().split(',').map(t => t.replace(/[`.]/g, '').trim())
    : [];

  let existingFiles = [];
  try {
    const folderPath = path.join(__dirname, folderName);
    if (fs.existsSync(folderPath)) {
      existingFiles = fs.readdirSync(folderPath);
    }
  } catch (e) {}

  const cardId = generateId('ca', index);
  const checklistId = generateId('cl', index);
  
  let allDone = true;
  const checkItems = temasRaw.map((tema, i) => {
    const isDone = existingFiles.some(file => file.toLowerCase().includes(tema.toLowerCase()));
    if (!isDone) allDone = false;
    return {
      "id": generateId('ci', (index * 100) + i),
      "name": tema,
      "state": isDone ? "complete" : "incomplete",
      "pos": (i + 1) * 1024
    };
  });

  let labelId = trelloData.labels[1].id;
  if (index <= 2) labelId = trelloData.labels[0].id;
  if (index >= 11) labelId = trelloData.labels[2].id;

  trelloData.cards.push({
    "id": cardId,
    "name": title,
    "desc": `Objetivo: ${desc}`,
    "closed": false,
    "idList": allDone ? listDoneId : listBacklogId,
    "idBoard": boardId,
    "idLabels": [labelId],
    "idChecklists": [checklistId],
    "pos": (index + 1) * 16384,
    "badges": { "description": true, "checkItems": checkItems.length, "checkItemsChecked": checkItems.filter(i => i.state === 'complete').length },
    "checkItemStates": []
  });

  trelloData.checklists.push({
    "id": checklistId,
    "idCard": cardId,
    "idBoard": boardId,
    "name": "Temas del Módulo",
    "pos": 16384,
    "checkItems": checkItems
  });
});

fs.writeFileSync('trello_study_plan.json', JSON.stringify(trelloData, null, 2));
console.log('Final JSON generated with Full Export format and IDs');
