import React from 'react'
import Enquetes from '../assets/Enquetes.png' 
import BasLesMasque from '../assets/BasLesMasque.png'
import { useNavigate } from 'react-router-dom'

const projets = [
  { 
    id: 1, 
    src: Enquetes, 
    alt: "Projet Les Enquêtes Toxiques", 
    lien: "https://kaci2000.itch.io/les-enquetes-toxiques?__cf_chl_tk=vMrjX1_aGBAfMfEqWrNDYIIzAnCGq_uXn3KmmUhnIDY-1776604445-1.0.1.1-uNUWNPB496WajD4773nvJ76YPiXKR.bEeWe2d6qfYXk", 
    titre: "Interactive Fiction",
    description: "Un jeu de plateformes avec Unity. Mécanique de saut, ennemis et checkpoints.",
    route: "/game2"

  },
  { 
    id: 2, 
    src: BasLesMasque, 
    alt: "Projet 2", 
    lien: "https://www.lesite.com", 
    titre: "RPG Prototype",
    description: "Prototype RPG avec système d'inventaire et dialogues.",
    route: "/game1"
  },
  { 
    id: 3, 
    src: Enquetes, 
    alt: "Projet 3", 
    lien: "https://www.lesite.com", 
    titre: "Game Jam",
    description: "Jeu créé en 48h sur le thème du temps.",
    route: "/game1"
  },
]

const Project = () => {
  const navigate = useNavigate()
  return (
    <div className='min-h-screen w-full flex flex-col items-center justify-center py-20 px-8 bg-zinc-950' >
      
      <h2 className='text-5xl font-bold text-white mb-4'>Mes <span className='text-blue-400'>Projets</span></h2>
      <p className='text-slate-400 mb-16 text-lg'>Quelques projets que j'ai réalisés </p>

      <div className='flex flex-row gap-8 flex-wrap justify-center'>
        {projets.map((projet) => (
          <div key={projet.id} className='bg-slate-800 rounded-2xl overflow-hidden w-80 flex flex-col hover:scale-105 transition duration-300 border border-slate-700'>
            
            <img 
              src={projet.src} 
              alt={projet.alt} 
              className='w-full h-48 object-cover'
            />

            <div className='flex flex-col gap-3 p-5 flex-1'>
              <h3 className='text-xl font-bold text-white'>{projet.titre}</h3>
              <p className='text-slate-400 text-sm'>{projet.description}</p>
              <a 
                href={projet.lien}
                target="_blank"
                rel="noreferrer"
                className='mt-auto bg-blue-500 hover:bg-blue-600 text-white text-center font-bold py-2 px-4 rounded-xl transition'
              >
                Voir Page Itch →
              </a>
              <div className='mt-auto flex gap-2'>
                
                {projet.route && (
                  <button
                    onClick={() => navigate(projet.route)}
                    className='flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-xl transition'
                  >
                     Jouer
                  </button>
                )}
              </div>
            </div>
             

          </div>
        ))}
      </div>
      <div>
      </div>
    </div>
  )
}

export default Project
