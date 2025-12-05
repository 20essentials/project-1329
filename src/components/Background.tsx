import './Background.css'

export function Background() {
  return (
    <div className='ocean-depths-pattern'>
      <svg className='texture-filter'>
        <filter id='ocean-texture'>
          <feTurbulence
            result='noise'
            numOctaves={3}
            baseFrequency={0.6}
            type='turbulence'
          />
          <feSpecularLighting
            result='specular'
            lightingColor='#66d9ff'
            specularExponent={20}
            specularConstant={0.8}
            surfaceScale={2}
            in='noise'
          >
            <fePointLight z={100} y={120} x={120} />
          </feSpecularLighting>
          <feComposite
            result='litNoise'
            operator='over'
            in2='SourceGraphic'
            in='specular'
          />
          <feBlend mode='screen' in2='litNoise' in='SourceGraphic' />
        </filter>
      </svg>
    </div>
  );
}
