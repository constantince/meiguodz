'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getStates, type Country } from '@/lib/addressGenerator'

interface AddressGeneratorProps {
  currentCountry: Country
  currentState: string
  states: Array<{ full: string; abbr: string }>
}

const AddressGenerator = ({
  currentCountry,
  currentState,
  states: initialStates,
}: AddressGeneratorProps) => {
  const router = useRouter()
  const [country, setCountry] = useState<Country>(currentCountry)
  const [state, setState] = useState(currentState)
  const [isLoading, setIsLoading] = useState(false)
  const [states, setStates] = useState(initialStates)

  // 当国家改变时，更新州列表
  useEffect(() => {
    const newStates = getStates(country)
    setStates(newStates)
    // 重置为默认州
    const defaultState = country === 'US' ? 'CA' : 'ON'
    setState(defaultState)
  }, [country])

  // 同步 props 变化
  useEffect(() => {
    setCountry(currentCountry)
    setState(currentState)
    setIsLoading(false)
  }, [currentCountry, currentState])

  const handleGenerateRealAddress = () => {
    setIsLoading(true)
    const params = new URLSearchParams({
      country,
      state,
      type: 'real',
    })
    window.location.href = `/?${params.toString()}`
  }

  const handleCountryChange = (newCountry: Country) => {
    setCountry(newCountry)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          生成真实地址
        </h2>
        <p className="text-sm text-gray-500">
          选择国家和州/省，点击按钮生成真实地址
        </p>
      </div>

      {/* Country Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          选择国家
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleCountryChange('US')}
            disabled={isLoading}
            className={`px-4 py-3 rounded-lg font-medium transition-all ${
              isLoading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : country === 'US'
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            美国
          </button>
          <button
            onClick={() => handleCountryChange('CA')}
            disabled={isLoading}
            className={`px-4 py-3 rounded-lg font-medium transition-all ${
              isLoading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : country === 'CA'
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            加拿大
          </button>
        </div>
      </div>

      {/* State Selection */}
      <div className="mb-6">
        <label
          htmlFor="state-select"
          className="block text-sm font-medium text-gray-700 mb-3"
        >
          选择州/省
        </label>
        <select
          id="state-select"
          value={state}
          onChange={(e) => setState(e.target.value)}
          disabled={isLoading}
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
            isLoading ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
          }`}
        >
          {states.map((s) => (
            <option key={s.abbr} value={s.abbr}>
              {s.full} ({s.abbr})
            </option>
          ))}
        </select>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerateRealAddress}
        disabled={isLoading}
        className={`w-full px-6 py-4 rounded-lg font-semibold text-lg transition-all ${
          isLoading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-primary text-white hover:bg-opacity-90 shadow-md hover:shadow-lg active:scale-95'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            正在生成...
          </span>
        ) : (
          '生成真实地址'
        )}
      </button>

      {/* Info Text */}
      <p className="mt-4 text-xs text-gray-500 text-center">
        真实地址通过 OpenStreetMap API 获取，可能需要几秒钟
      </p>
    </div>
  )
}

export default AddressGenerator
