interface GolaLogoProps {
  size?: number
  className?: string
}

const GolaLogo = ({ size = 48, className = '' }: GolaLogoProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer rounded diamond shape */}
    <path
      d="M100 10 C55 10 10 55 10 100 C10 145 55 190 100 190 C145 190 190 145 190 100 C190 55 145 10 100 10Z"
      fill="#C8102E"
      style={{ clipPath: 'none' }}
    />
    <path
      d="M60 30 L30 60 L30 140 L60 170 L140 170 L170 140 L170 60 L140 30Z"
      fill="#C8102E"
      rx="20"
    />
    {/* The abstract G shape inside */}
    <path
      d="M130 70 C130 50 115 38 100 38 C75 38 55 58 55 85 C55 112 72 130 100 130 C118 130 130 120 136 108 L136 90 L100 90 L100 105 L118 105 C114 113 108 117 100 117 C80 117 70 103 70 85 C70 67 83 52 100 52 C111 52 118 58 122 65Z"
      fill="white"
    />
    {/* Inner flame/hook of G */}
    <path
      d="M108 80 C108 80 118 80 118 90 C118 100 108 102 100 105 C108 105 128 101 128 88 C128 76 118 70 108 70Z"
      fill="#C8102E"
    />
  </svg>
)

export default GolaLogo
