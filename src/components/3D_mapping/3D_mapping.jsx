import './3D_mapping.css'
import { useEffect, useState } from 'react'

function Mapping(){

  const [mappedFile, setMappedFile] = useState(null);
  const [imgArr, setImgArr] = useState([]);

  function handleInp(e){
    const files = e.target.files
    console.log(files)
  }

  useEffect(() => {

    const sumbitBtn = document.querySelector('.sumbit-btn');

    sumbitBtn.addEventListener("click", ()=> {
      const filesInput = document.querySelector('.filesInput').files;

      for (let i of filesInput) {
        console.log(i.name)
      }

    });


  },[])

  return(
    <>
    <h1>GeoVision</h1>
    
      <section id="center">
        <div className="first-pos">
          <h2 style={{marginBottom : "20px"}}>Upload the Pictures</h2>
          <div className='wrap'>
            <input type="file" className='filesInput' onChange={handleInp} multiple accept="image/*,.pdf"/>
            <div className='imgPreview'>

            </div>
          </div>

          </div>
        

        <button className='sumbit-btn'>Sumbit</button>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>

      <section id="output">Download the file from here <button></button></section>
    </>
  )
}

export default Mapping;

