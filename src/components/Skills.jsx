import React from 'react'

const skills = [
  { nom: "Unity" },
  { nom: "Godot" },
  { nom: "C#" },
  { nom: "GDScript" },
  { nom: "Blender" },
  { nom: "Git" },
]

const competences = [
  { nom: "Game Design" },
  { nom: "Level Design" },
  { nom: "Modélisation 3D" },
  { nom: "Game Jam" },
  { nom: "Travail en équipe" },
  { nom: "Créativité" },
]

const Skills = () => {
  return (
    <div className='min-h-screen w-full flex flex-col items-center justify-center py-20 px-8'>

      <h2 className='text-5xl font-bold text-white mb-4'>
        Skills & <span className='text-blue-400'>Compétences</span>
      </h2>
      <p className='text-slate-400 mb-16 text-lg'>Ce que je sais faire </p>

      <div className='flex flex-row gap-16 flex-wrap justify-center w-full max-w-4xl'>

        <div className='flex flex-col gap-4 flex-1 min-w-72'>
          <h3 className='text-2xl font-bold text-white mb-2'>Skills techniques</h3>
          {skills.map((skill) => (
            <div key={skill.nom} className='flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 hover:border-blue-400 transition'>
              <span className='text-white font-medium'>{skill.nom}</span>
            </div>
          ))}
        </div>

        <div className='w-px bg-slate-700 self-stretch hidden md:block'/>

        <div className='flex flex-col gap-4 flex-1 min-w-72'>
          <h3 className='text-2xl font-bold text-white mb-2'> Compétences</h3>
          {competences.map((comp) => (
            <div key={comp.nom} className='flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 hover:border-blue-400 transition'>
              <span className='text-white font-medium'>{comp.nom}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Skills
