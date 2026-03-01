'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import type { Country, AddressType } from '@/lib/addressGenerator'

interface AddressControlsProps {
  currentCountry: Country
  currentState: string
  currentType: AddressType
  states: Array<{ full: string; abbr: string }>
}

const AddressControls = ({
  currentCountry,
  currentState,
  currentType,
  states,
}: AddressControlsProps) => {
  const router = useRouter()
  const [country, setCountry] = useState<Country>(currentCountry)
  const [state, setState] = useState(currentState)
  const [type, setType] = useState<AddressType>(currentType)
  const [isLoading, setIsLoading] = useState(false)

  // 同步 props 变化
  useEffect(() => {
    setCountry(currentCountry)
    setState(currentState)
    setType(currentType)
    setIsLoading(false) // 页面加载完成后重置加载状态
  }, [currentCountry, currentState, currentType])

  const handleGenerate = (newType: AddressType) => {
    if (isLoading) return; // 防止重复点击
    
    setIsLoading(true)
    setType(newType)
    const params = new URLSearchParams({
      country,
      state,
      type: newType,
    })
    
    // 使用 window.location 确保页面完全重新加载
    window.location.href = `/?${params.toString()}`
  }

  const handleCountryChange = (newCountry: Country) => {
    if (isLoading) return;
    
    setIsLoading(true)
    setCountry(newCountry)
    // 重置为默认州和默认类型（真实地址）
    const defaultState = newCountry === 'US' ? 'CA' : 'ON'
    setState(defaultState)
    const params = new URLSearchParams({
      country: newCountry,
      state: defaultState,
      type: 'real',
    })
    window.location.href = `/?${params.toString()}`
  }

  const handleStateChange = (newState: string) => {
    if (isLoading) return;
    
    setIsLoading(true)
    setState(newState)
    const params = new URLSearchParams({
      country,
      state: newState,
      type: 'real',
    })
    window.location.href = `/?${params.toString()}`
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        生成选项
      </h2>

      {/* Country Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          选择国家
        </label>
        <div className="flex gap-4">
          <button
            onClick={() => handleCountryChange('US')}
            disabled={isLoading}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
              isLoading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : country === 'US'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            美国
          </button>
          <button
            onClick={() => handleCountryChange('CA')}
            disabled={isLoading}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
              isLoading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : country === 'CA'
                ? 'bg-primary text-white'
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
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          选择州/省
        </label>
        <select
          id="state-select"
          value={state}
          onChange={(e) => handleStateChange(e.target.value)}
          disabled={isLoading}
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
            isLoading ? 'bg-gray-100 cursor-not-allowed' : ''
          }`}
        >
          {states.map((s) => (
            <option key={s.abbr} value={s.abbr}>
              {s.full} ({s.abbr})
            </option>
          ))}
        </select>
      </div>

      {/* Address Type Buttons */}
      <div className="space-y-3">
        {country === 'US' && (
          <button
            onClick={() => handleGenerate('tax-free')}
            disabled={isLoading}
            className={`w-full px-6 py-4 rounded-lg font-semibold text-lg transition-colors ${
              isLoading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : type === 'tax-free'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isLoading && type === 'tax-free' ? '生成中...' : '生成免税州地址（真实）'}
          </button>
        )}
      </div>
    </div>
  )
}

export default AddressControls
