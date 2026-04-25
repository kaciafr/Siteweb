import { div } from 'framer-motion/client'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { Unity, useUnityContext } from 'react-unity-webgl'



const Game2 = () => {
  const navigate = useNavigate()
  const [received, setReceived] = useState(0)
  const [delayDone, setDelayDone] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayDone(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])


const { unityProvider, loadingProgression, isLoaded } = useUnityContext({
  loaderUrl: "/UnityGame/Build/UnityGame.loader.js",
  frameworkUrl: "/UnityGame/Build/UnityGame.framework.js.br",
  dataUrl: "/UnityGame/Build/UnityGame.data.br",
  codeUrl: "/UnityGame/Build/UnityGame.wasm.br",
})

 return (
    <div className='min-h-screen flex flex-col justify-center items-center'>
      <button 
        onClick={() => navigate('/projects')}
        className='bg-slate-800 text-white px-4 py-2 m-4 rounded-xl w-fit'
      >
        ← Retour
      </button>

      {(!delayDone || !isLoaded) && (
        <div className="flex flex-col items-center gap-2">
          <span className="loading loading-spinner text-gray-100 h-20 w-20"></span>
          <p className="text-white text-sm">
            Chargement... {Math.round(loadingProgression * 100)}%
          </p>
        </div>
      )}

      <Unity 
        unityProvider={unityProvider}
        className='w-[1280px] h-[720px]'
        style={{ display: delayDone && isLoaded ? 'block' : 'none' }}
      />

    </div>
  )
}

export default Game2