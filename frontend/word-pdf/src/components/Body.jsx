import React, { useState } from 'react'
import img from './file.png'
import axios from 'axios'

const Body = () => {
  const [filename,setFilename] = useState('');
  function filenamehandler(e){
    setFilename(e.target.files[0]);
  }
  async function convertor(e){
    e.preventDefault();
    if(!filename){
      alert('Pls select a file');
      return;
    }else{
      const formData = new FormData();
      await formData.append("wordfile",filename);
      try {
         axios.post('http://localhost:8080/convertor',formData)
      } catch (error) {
        console.log(error)
      }
    }
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f172a]">
      <div className="border-2 border-dashed border-indigo-500 rounded-lg p-10 w-[450px] text-center bg-[#1e293b] shadow-lg">
        
        <h2 className="text-xl font-semibold text-white mb-2">
          Convert Word to PDF
        </h2>
        <p className="text-gray-400 mb-6 text-sm">
            Upload your file to get converted to PDF
        </p>

        <label className="flex items-center justify-center w-full h-20 bg-white rounded-lg cursor-pointer mb-4">
            <img src={img} alt="file" className="w-5 h-5 mr-2" />
            <span className="text-gray-700 font-medium">{filename ? filename.name : 'CHOOSE FILE'}</span>
            <input type="wordfile" onChange={filenamehandler}  className="hidden" accept='.doc,.docx'/>
        </label>
        <button onClick={convertor} className="w-full py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition">
          Convert File
        </button>
      </div>
    </div>
  )
}

export default Body
