const fs = require('fs')
const path = require('path')

const projectsDir = path.join(__dirname, '..', 'public', 'projects')

async function run(){
  const files = await fs.promises.readdir(projectsDir)
  // keep only images
  const imgs = files.filter(f => /\.(png|jpe?g|webp|svg)$/i.test(f))
  if(imgs.length === 0){
    console.log('No image files found in', projectsDir)
    return
  }

  // Sort to keep deterministic order (original by name)
  imgs.sort()

  const mapping = {}
  let counter = 1
  for(const f of imgs){
    const ext = path.extname(f).toLowerCase()
    const newName = `dizy${counter}${ext}`
    const oldPath = path.join(projectsDir, f)
    const newPath = path.join(projectsDir, newName)
    // If already the same name skip
    if(f === newName) { mapping[f] = `/projects/${newName}`; counter++; continue }
    await fs.promises.rename(oldPath, newPath)
    mapping[f] = `/projects/${newName}`
    console.log(`Renamed ${f} -> ${newName}`)
    counter++
  }

  // Update siteData.ts to use dizy1..dizy4 for known projects
  const dataPath = path.join(__dirname, '..', 'src', 'data', 'siteData.ts')
  let content = await fs.promises.readFile(dataPath, 'utf8')

  // replace any image: '/projects/... with standardized names for first four images
  const replacements = [ '/projects/dizy1.png', '/projects/dizy2.png', '/projects/dizy3.png', '/projects/dizy4.png' ]
  for(let i=0;i<4;i++){
    const repl = replacements[i]
    // simple heuristic: replace the first occurrence of image: '/projects/...'
    content = content.replace(/image: .*?,/s, `image: '${repl}',\n  `)
  }

  await fs.promises.writeFile(dataPath, content, 'utf8')
  console.log('Updated src/data/siteData.ts with normalized project image names.')
}

run().catch(err => { console.error(err); process.exit(1) })
