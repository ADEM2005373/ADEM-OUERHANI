const fs = require('fs')
const path = require('path')

const projectsDir = path.join(__dirname, '..', 'public', 'projects')
const dizyDir = path.join(projectsDir, 'dizy')
;
(async ()=>{
  try{
    await fs.promises.mkdir(dizyDir, { recursive: true })
    const files = await fs.promises.readdir(projectsDir)
    const pngs = files.filter(f => f.toLowerCase().endsWith('.png'))
    if(pngs.length === 0){
      console.log('No PNG files found in', projectsDir)
      return
    }

    const copied = []
    for(const f of pngs){
      const src = path.join(projectsDir, f)
      const dest = path.join(dizyDir, f)
      if(path.resolve(src) === path.resolve(dest)) continue
      await fs.promises.copyFile(src, dest)
      copied.push(`/projects/dizy/${f}`)
    }

    console.log('Copied', copied.length, 'files to', dizyDir)

    // update siteData.ts to add gallery array to dizy-web project
    const dataPath = path.join(__dirname, '..', 'src', 'data', 'siteData.ts')
    let content = await fs.promises.readFile(dataPath, 'utf8')

    const marker = "id: 'dizy-web',"
    const idx = content.indexOf(marker)
    if(idx === -1){
      console.log('Could not find dizy-web project in siteData.ts')
      return
    }
    // find position after description line
    const featuredPos = content.indexOf('featured: true', idx)
    if(featuredPos === -1){
      console.log('Could not find featured marker to insert gallery before; aborting update.')
      return
    }

    // prepare gallery text
    const galleryText = `    gallery: [\n${copied.map(p => "      '"+p+"',\n").join('')}    ],\n`

    // insert galleryText before 'featured: true'
    const newContent = content.slice(0, featuredPos) + galleryText + content.slice(featuredPos)
    await fs.promises.writeFile(dataPath, newContent, 'utf8')
    console.log('Updated src/data/siteData.ts with gallery for dizy-web')

  }catch(err){
    console.error(err)
    process.exit(1)
  }
})()
