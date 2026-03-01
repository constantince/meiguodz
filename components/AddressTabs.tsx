'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getStates, type Country, type Address } from '@/lib/addressGenerator'
import AddressDisplay from './AddressDisplay'
import AddressGenerator from './AddressGenerator'

interface AddressTabsProps {
  initialAddress: Address
  currentCountry: Country
  currentState: string
}

const AddressTabs = ({
  initialAddress,
  currentCountry,
  currentState,
}: AddressTabsProps) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'virtual' | 'real'>(
    initialAddress.type === 'virtual' ? 'virtual' : 'real'
  )
  const [address, setAddress] = useState<Address>(initialAddress)
  const [isLoading, setIsLoading] = useState(false)
  const [country, setCountry] = useState<Country>(currentCountry)
  const [state, setState] = useState(currentState)
  const [states, setStates] = useState(getStates(country))

  // 当国家改变时，更新州列表
  useEffect(() => {
    const newStates = getStates(country)
    setStates(newStates)
    const defaultState = country === 'US' ? 'CA' : 'ON'
    setState(defaultState)
  }, [country])

  // 同步 props 变化
  useEffect(() => {
    setAddress(initialAddress)
    setActiveTab(initialAddress.type === 'virtual' ? 'virtual' : 'real')
    setCountry(currentCountry)
    setState(currentState)
    setIsLoading(false)
  }, [initialAddress, currentCountry, currentState])

  // 切换 tab
  const handleTabChange = (tab: 'virtual' | 'real') => {
    if (isLoading) return
    
    setActiveTab(tab)
    
    if (tab === 'virtual') {
      // 切换到虚拟地址，刷新页面生成虚拟地址
      const params = new URLSearchParams({
        country,
        state,
        type: 'virtual',
      })
      window.location.href = `/?${params.toString()}`
    }
    // 如果切换到真实地址 tab，但还没有真实地址，会显示生成器组件
  }

  const handleCountryChange = (newCountry: Country) => {
    setCountry(newCountry)
  }

  return (
    <div>
      {/* Tab Navigation */}
      <div className="bg-white rounded-t-lg shadow-lg overflow-hidden">
        <div className="flex">
          <button
            onClick={() => handleTabChange('virtual')}
            disabled={isLoading}
            className={`flex-1 px-6 py-4 text-lg font-semibold transition-all ${
              isLoading
                ? 'cursor-not-allowed opacity-50'
                : activeTab === 'virtual'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            虚拟地址
          </button>
          <button
            onClick={() => handleTabChange('real')}
            disabled={isLoading}
            className={`flex-1 px-6 py-4 text-lg font-semibold transition-all ${
              isLoading
                ? 'cursor-not-allowed opacity-50'
                : activeTab === 'real'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            真实地址
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-b-lg shadow-lg">
        {activeTab === 'virtual' ? (
          <div>
            <AddressDisplay address={address} />
          </div>
        ) : (
          <div>
            {address.type === 'real' || address.type === 'tax-free' ? (
              <AddressDisplay address={address} />
            ) : (
              <div className="p-6 md:p-8">
                <AddressGenerator
                  currentCountry={country}
                  currentState={state}
                  states={states}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AddressTabs
