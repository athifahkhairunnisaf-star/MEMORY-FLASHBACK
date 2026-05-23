<<<<<<< HEAD
const gallery = document.getElementById("gallery")

async function uploadMemory(){

  const username =
  document.getElementById("username").value

  const caption =
  document.getElementById("caption").value

  const imageFile =
  document.getElementById("imageInput").files[0]

  if(!imageFile){
    alert("Choose image first!")
    return
  }

  const fileName =
`${Date.now()}-${imageFile.name}`

const filePath =
`uploads/${fileName}`

// upload image
const { data, error } =
await db.storage
.from('memories')
.upload(filePath, imageFile)

if(error){
  console.log(error)
  alert(error.message)
  return
}

// get public url
const { data: publicUrl } =
db.storage
.from('memories')
.getPublicUrl(filePath)

  // save database
  const { error: dbError } =
  await db
  .from('memories')
  .insert([
    {
      username,
      caption,
      image: publicUrl.publicUrl,
      created_at:new Date()
    }
  ])

  if(dbError){
    alert(dbError.message)
    return
  }

  alert("Memory Uploaded!")
}

async function loadMemories(){

  const { data, error } =
  await db
  .from('memories')
  .select('*')
  .order('created_at', { ascending:false })

  if(error){
    console.log(error)
    return
  }

  gallery.innerHTML = ""

  if(data){

    data.forEach(memory => {

      gallery.innerHTML += `
      
      <div class="memory-card">

        <img src="${memory.image}"
        onclick="openLightbox('${memory.image}')">

        <div class="memory-content">

          <h3>${memory.username}</h3>

          <p>${memory.caption}</p>

          <small>
          ${new Date(memory.created_at)
          .toLocaleString()}
          </small>

        </div>

      </div>
      
      `

    })

  }

}

loadMemories()

setInterval(loadMemories,3000)

/* LIGHTBOX */

function openLightbox(src){
  document.getElementById("lightbox").style.display="flex"
  document.getElementById("lightboxImg").src=src
}

function closeLightbox(){
  document.getElementById("lightbox").style.display="none"
}

/* MUSIC */

const audio = document.getElementById("audio")
const playBtn = document.getElementById("playBtn")

playBtn.onclick = () => {

  if(audio.paused){
    audio.play()
    playBtn.innerHTML="⏸"
  }else{
    audio.pause()
    playBtn.innerHTML="▶"
  }

=======
const gallery = document.getElementById("gallery")

async function uploadMemory(){

  const username =
  document.getElementById("username").value

  const caption =
  document.getElementById("caption").value

  const imageFile =
  document.getElementById("imageInput").files[0]

  if(!imageFile){
    alert("Choose image first!")
    return
  }

  const fileName =
`${Date.now()}-${imageFile.name}`

const filePath =
`uploads/${fileName}`

// upload image
const { data, error } =
await db.storage
.from('memories')
.upload(filePath, imageFile)

if(error){
  console.log(error)
  alert(error.message)
  return
}

// get public url
const { data: publicUrl } =
db.storage
.from('memories')
.getPublicUrl(filePath)

  // save database
  const { error: dbError } =
  await db
  .from('memories')
  .insert([
    {
      username,
      caption,
      image: publicUrl.publicUrl,
      created_at:new Date()
    }
  ])

  if(dbError){
    alert(dbError.message)
    return
  }

  alert("Memory Uploaded!")
}

async function loadMemories(){

  const { data, error } =
  await db
  .from('memories')
  .select('*')
  .order('created_at', { ascending:false })

  if(error){
    console.log(error)
    return
  }

  gallery.innerHTML = ""

  if(data){

    data.forEach(memory => {

      gallery.innerHTML += `
      
      <div class="memory-card">

        <img src="${memory.image}"
        onclick="openLightbox('${memory.image}')">

        <div class="memory-content">

          <h3>${memory.username}</h3>

          <p>${memory.caption}</p>

          <small>
          ${new Date(memory.created_at)
          .toLocaleString()}
          </small>

        </div>

      </div>
      
      `

    })

  }

}

loadMemories()

setInterval(loadMemories,3000)

/* LIGHTBOX */

function openLightbox(src){
  document.getElementById("lightbox").style.display="flex"
  document.getElementById("lightboxImg").src=src
}

function closeLightbox(){
  document.getElementById("lightbox").style.display="none"
}

/* MUSIC */

const audio = document.getElementById("audio")
const playBtn = document.getElementById("playBtn")

playBtn.onclick = () => {

  if(audio.paused){
    audio.play()
    playBtn.innerHTML="⏸"
  }else{
    audio.pause()
    playBtn.innerHTML="▶"
  }

>>>>>>> 278eef32ceb13ba923e8fd333236df8ec6ffc85b
}