import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode.react';
import { cn } from '@/lib/utils';

export default function QRCodeGenerator() {
  const [inputValue, setInputValue] = useState('');
  const [qrCodeValue, setQrCodeValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const handleGenerateQRCode = () => {
    if (inputValue.trim() === '') return;
    
    setIsGenerating(true);
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      setQrCodeValue(inputValue.trim());
      setIsGenerating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-2">极简二维码生成器</h1>
          <p className="text-gray-600 dark:text-gray-300">无需注册，即时生成可保存的二维码</p>
        </div>

        {/* Main Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 transition-all duration-300 hover:shadow-xl">
          <div className="space-y-8">
            {/* Input Section */}
            <div>
              <label htmlFor="qr-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                粘贴你的网址或文本链接
              </label>
              <textarea
                id="qr-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="例如: https://example.com 或任意文本内容"
              className="w-full min-h-[120px] px-4 py-4 text-base border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-all resize-none"
              />

              <button 
                onClick={handleGenerateQRCode}
                disabled={!inputValue.trim() || isGenerating}
                className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    <span>生成中...</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-qrcode"></i>
                    <span>生成二维码</span>
                  </>
                )}
              </button>

            </div>

            {/* QR Code Display Section */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              {qrCodeValue ? (
                <div className="relative bg-white p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-lg">
                  {isGenerating ? (
                    <div className="w-64 h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg">
                      <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2"></div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">生成中...</p>
                      </div>
                    </div>
                  ) : (
                    <QRCode
                      value={qrCodeValue}
                      size={256}
                      level="H" // High error correction level for better scannability
                      className="transition-opacity duration-300"
                    />
                  )}
                  {/* <div className="absolute bottom-3 right-3 bg-gray-100 dark:bg-gray-700 text-xs px-2 py-1 rounded text-gray-600 dark:text-gray-300">
                    右键点击保存图片
                  </div> */}
                </div>
              ) : (
                <div className="w-full max-w-xs h-64 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600">
                  <p className="text-gray-500 dark:text-gray-400 text-center px-4">
                    输入内容后，二维码将显示在这里
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400">
          <p>极简工具 © {new Date().getFullYear()} | 保护您的隐私，所有内容均在本地生成</p>
        </div>
      </div>
    </div>
  );
}