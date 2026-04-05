import './SpinTheWheel.css';
import { useState, useRef, useEffect } from 'react';
import SpinTheWheelArrow from '/images/spin-the-wheel/spin-the-wheel-arrow.svg';

function SpinTheWheel() {

  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const [SpinTheWheelNames, setSpinTheWheelNames] = useState<string[]>(() => {
    const savedNames = localStorage.getItem('spinTheWheelNames');
    return savedNames ? JSON.parse(savedNames) : [];
  });
  useEffect(() => {
    localStorage.setItem(
      'spinTheWheelNames',
      JSON.stringify(SpinTheWheelNames)
    );
  }, [SpinTheWheelNames]);

  const [SpinTheWheelResult, setSpinTheWheelResult] = useState<string>('');

  const [wheelRotation, setWheelRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  const colors = [
    '#00b894',
    '#2ecc71',
    '#e17055',
    '#d63031',
    '#fab1a0',
    '#fdcb6e',
    '#ffeaa7',
    '#00cec9',
    '#0984e3',
    '#ffa502',
    '#ff7f50',
    '#4ecdc4',
    '#ff6b6b',
    '#ff4757',
    '#1abc9c',
    '#45b7d1',
    '#3742fa',
    '#6c5ce7',
    '#a29bfe',
    '#fd79a8',
    '#e84393'
  ];

  const generateWheelGradient = () => {
    if (SpinTheWheelNames.length === 0) {
      return 'rgb(155, 218, 255)';
    }

    const sectionSize = 360 / SpinTheWheelNames.length;

    const gradient = SpinTheWheelNames.map((_, index) => {
      const start = index * sectionSize;
      const end = (index + 1) * sectionSize;
      return `${colors[index % colors.length]} ${start}deg ${end}deg`;
    }).join(', ');

    return `conic-gradient(${gradient})`;
  };

  const updateNames = () => {
    if (textAreaRef.current) {
      const names = textAreaRef.current.value
        .split(',')
        .map(name => name.trim())
        .filter(name => name !== '');

      setSpinTheWheelNames(names);
      setSpinTheWheelResult('');

      if (names.length === 0) {
        setWheelRotation(0);
      }
    }
  };

  const spinTheWheelHandleSpin = () => {
    if (SpinTheWheelNames.length === 0 || isSpinning) return;

    setIsSpinning(true);

    const randomIndex = Math.floor(Math.random() * SpinTheWheelNames.length);
    const selectedName = SpinTheWheelNames[randomIndex];

    const sectionSize = 360 / SpinTheWheelNames.length;

    const targetAngle =
      360 - (randomIndex * sectionSize + sectionSize / 2);

    const currentAngle = wheelRotation % 360;

    let rotationNeeded = targetAngle - currentAngle;

    if (rotationNeeded < 0) {
      rotationNeeded += 360;
    }

    const extraSpins = 360 * 5;

    const newRotation = wheelRotation + extraSpins + rotationNeeded;

    setWheelRotation(newRotation);

    setTimeout(() => {
      setSpinTheWheelResult(selectedName);
      setIsSpinning(false);
    }, 4000);
  };

  return (
    <div className="spin-the-wheel-wrapper">
      <div className="spin-the-wheel-container">
        <div className="spin-the-wheel-wheel-container">
          <div
            className="spin-the-wheel-wheel"
            style={{
              transform: `rotate(${wheelRotation}deg)`,
              backgroundImage: SpinTheWheelNames.length > 0 ? generateWheelGradient() : undefined,
              backgroundColor: SpinTheWheelNames.length === 0 ? '#ffffff' : undefined,
            }}
          >
            {SpinTheWheelNames.map((name, index) => {
              const sectionAngle = 360 / SpinTheWheelNames.length;
              const angle = index * sectionAngle + sectionAngle / 2;

              return (
                <div
                  key={index}
                  className="spin-the-wheel-wheel-item"
                  style={{
                    transform: `rotate(${angle}deg) translateY(clamp(-85px, -18vw, -170px)) rotate(90deg)`,
                  }}
                >
                  {name}
                </div>
              );
            })}
            <div className="spin-the-wheel-wheel-center-dot"></div>
          </div>

          <button
            className="spin-the-wheel-spin-button"
            onClick={spinTheWheelHandleSpin}
            disabled={SpinTheWheelNames.length === 0 || isSpinning}
            style={{
              cursor: SpinTheWheelNames.length === 0 ? 'not-allowed' : 'pointer',
              backgroundColor: SpinTheWheelNames.length === 0 ? '#ccc' : 'rgb(255, 80, 60)',
            }}
          >
            SPIN
          </button>

          <img
            className="spin-the-wheel-arrow"
            src={SpinTheWheelArrow}
          />
        </div>

        <div className="spin-the-wheel-add-names-container">
          <div className="spin-theWheel-add-names-header">Add Names</div>
          <textarea
            ref={textAreaRef}
            defaultValue={SpinTheWheelNames.join(', ')}
            className="spin-the-wheel-add-names-textarea"
            placeholder="Enter names here, separated by commas"
          ></textarea>
          <button
            onClick={updateNames}
            className="spin-the-wheel-add-names-button"
          >
            Update Names
          </button>

          {SpinTheWheelResult && (
            <div className="spin-the-wheel-result-container">
              <div className="spin-the-wheel-result-header">Result</div>
              <div className="spin-the-wheel-result-name">{SpinTheWheelResult}</div>
              <div className="spin-the-wheel-result-close-button" onClick={
                () => setSpinTheWheelResult('')
              }>Close</div>
              <div className="spin-the-wheel-result-delete-name-button" onClick={
                () => {
                  setSpinTheWheelNames(prevNames => prevNames.filter(name => name !== SpinTheWheelResult));
                  setSpinTheWheelResult('');
                }
              }>Delete Name</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SpinTheWheel;