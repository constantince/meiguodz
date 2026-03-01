'use client'

import { useState } from 'react'
import type { Address } from '@/lib/addressGenerator'

interface AddressDisplayProps {
  address: Address
}

const AddressDisplay = ({ address }: AddressDisplayProps) => {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const getTypeLabel = () => {
    switch (address.type) {
      case 'virtual':
        return { text: '虚拟地址', color: 'bg-gray-500' }
      case 'real':
        return { text: '真实地址', color: 'bg-blue-500' }
      case 'tax-free':
        return { text: '免税州（真实）', color: 'bg-primary' }
      default:
        return { text: '未知', color: 'bg-gray-500' }
    }
  }

  const typeLabel = getTypeLabel()

  return (
    <div className="p-8">
      {/* Address Type Badge */}
      <div className="flex justify-center mb-6">
        <span
          className={`${typeLabel.color} text-white px-6 py-2 rounded-full text-lg font-semibold`}
        >
          {typeLabel.text}
        </span>
      </div>

      {/* Address Info */}
      <div className="space-y-4">
        {address.name && (
          <AddressItem
            label="姓名"
            value={address.name}
            onCopy={() => handleCopy(address.name, 'name')}
            copied={copied === 'name'}
          />
        )}
        {address.gender && (
          <AddressItem
            label="性别"
            value={address.gender}
            onCopy={() => handleCopy(address.gender, 'gender')}
            copied={copied === 'gender'}
          />
        )}
        {address.phone && (
          <AddressItem
            label="电话"
            value={address.phone}
            onCopy={() => handleCopy(address.phone.replace(/[()\s-]/g, ''), 'phone')}
            copied={copied === 'phone'}
          />
        )}
        <AddressItem
          label="完整地址"
          value={address.address}
          onCopy={() => handleCopy(address.address, 'address')}
          copied={copied === 'address'}
        />
        <AddressItem
          label="州/省"
          value={address.state}
          onCopy={() => handleCopy(address.state, 'state')}
          copied={copied === 'state'}
        />
        <AddressItem
          label="城市"
          value={address.city}
          onCopy={() => handleCopy(address.city, 'city')}
          copied={copied === 'city'}
        />
        <AddressItem
          label="街道"
          value={address.street}
          onCopy={() => handleCopy(address.street, 'street')}
          copied={copied === 'street'}
        />
      </div>

      {/* Verification Tip for Real Addresses */}
      {address.type === 'real' || address.type === 'tax-free' ? (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            💡 提示：您可以在{' '}
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(address.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold hover:text-blue-600"
            >
              Google Maps
            </a>{' '}
            或{' '}
            <a
              href={`https://www.usps.com/zip-code-lookup.htm`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold hover:text-blue-600"
            >
              USPS
            </a>{' '}
            上验证此地址的真实性
          </p>
        </div>
      ) : null}
    </div>
  )
}

interface AddressItemProps {
  label: string
  value: string
  onCopy: () => void
  copied: boolean
}

const AddressItem = ({ label, value, onCopy, copied }: AddressItemProps) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100">
      <span className="text-gray-600 font-medium min-w-[80px]">{label}:</span>
      <span className="flex-1 text-gray-900 text-right mr-4">{value}</span>
      <button
        onClick={onCopy}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          copied
            ? 'bg-primary text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        aria-label={`复制${label}`}
      >
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  )
}

export default AddressDisplay
