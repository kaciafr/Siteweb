import { useNavigate } from 'react-router-dom'

const Game3 = () => {
  const navigate = useNavigate()

  return (
    <div className='min-h-screen flex flex-col'>
      <button 
        onClick={() => navigate('/projects')}
        className='bg-slate-800 text-white px-4 py-2 m-4 rounded-xl w-fit'
      >
        ← Retour
      </button>

    </div>
  )
}

export default Game3