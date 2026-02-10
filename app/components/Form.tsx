'use client';

import { useState } from 'react';

interface FormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  stockName: string;
  stockExchange: string;
  sector: string;
  purposeOfAnalysis: string;
  wantComparison: string;
  secondStockName: string;
  deliveryTimeConfirm: boolean;
  pricingAcknowledge: boolean;
  termsCheckboxes: {
    stockNameChange: boolean;
    noRefund: boolean;
    educationalPurpose: boolean;
    noBuySellRec: boolean;
  };
  preferredContact: string;
  specificQuestion: string;
}

export default function Form() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    city: '',
    stockName: '',
    stockExchange: '',
    sector: '',
    purposeOfAnalysis: '',
    wantComparison: 'No',
    secondStockName: '',
    deliveryTimeConfirm: false,
    pricingAcknowledge: false,
    termsCheckboxes: {
      stockNameChange: false,
      noRefund: false,
      educationalPurpose: false,
      noBuySellRec: false,
    },
    preferredContact: 'WhatsApp',
    specificQuestion: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number is required';
    else if (!/^\d{10}$/.test(formData.mobileNumber)) newErrors.mobileNumber = 'Mobile number must be 10 digits';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';

    if (!formData.stockName.trim()) newErrors.stockName = 'Stock name is required';
    if (!formData.stockExchange) newErrors.stockExchange = 'Please select a stock exchange';

    if (!formData.deliveryTimeConfirm) newErrors.deliveryTimeConfirm = 'Please confirm delivery time';
    if (!formData.pricingAcknowledge) newErrors.pricingAcknowledge = 'Please acknowledge pricing';

    const allTermsChecked = formData.termsCheckboxes.stockNameChange &&
      formData.termsCheckboxes.noRefund &&
      formData.termsCheckboxes.educationalPurpose &&
      formData.termsCheckboxes.noBuySellRec;

    if (!allTermsChecked) newErrors.terms = 'All terms must be agreed to';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      if (name.startsWith('terms_')) {
        const field = name.replace('terms_', '');
        setFormData(prev => ({
          ...prev,
          termsCheckboxes: {
            ...prev.termsCheckboxes,
            [field]: checked
          }
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: checked
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    console.log('Form Data:', formData);
    setSubmitted(true);

    // Simulate form submission - in real app, send to backend
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        mobileNumber: '',
        email: '',
        city: '',
        stockName: '',
        stockExchange: '',
        sector: '',
        purposeOfAnalysis: '',
        wantComparison: 'No',
        secondStockName: '',
        deliveryTimeConfirm: false,
        pricingAcknowledge: false,
        termsCheckboxes: {
          stockNameChange: false,
          noRefund: false,
          educationalPurpose: false,
          noBuySellRec: false,
        },
        preferredContact: 'WhatsApp',
        specificQuestion: '',
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-4 text-green-600">Thank you for submitting!</h2>
          <p className="text-gray-700 mb-4">
            Our team will send you the payment link on your WhatsApp number shortly.
          </p>
          <p className="text-gray-700 mb-4">
            After successful payment, you will receive an invoice, and your stock research will start immediately.
          </p>
          <p className="text-gray-600 font-semibold">
            📊 Report delivery time: 60 minutes after payment
          </p>
          <p className="text-gray-500 mt-4">– Team Your Analyser</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Form Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Analyser</h1>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Fundamental Research Report Request Form</h2>
          <p className="text-gray-600 mb-2">
            This form is to collect details for generating a Fundamental Research Report of your selected stock.
          </p>
          <p className="text-gray-600 mb-2">
            After submitting the form, you will receive a payment link on your WhatsApp number.
          </p>
          <p className="text-blue-600 font-semibold">Report delivery time: 60 Minutes after successful payment.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* SECTION 1: Personal Details */}
          <div className="mb-8 pb-6 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 1: Personal Details (Customer Information)</h3>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                1. Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                2. Mobile Number (WhatsApp Active) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10-digit number"
                maxLength={10}
              />
              {errors.mobileNumber && <p className="text-red-500 text-sm mt-1">{errors.mobileNumber}</p>}
              <p className="text-gray-500 text-sm mt-1">Validation: Number (10 digits)</p>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                3. Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                4. City / State <span className="text-gray-500 text-sm">(Optional)</span>
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter city and state"
              />
            </div>
          </div>

          {/* SECTION 2: Stock Details */}
          <div className="mb-8 pb-6 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 2: Stock Details (MOST IMPORTANT)</h3>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                5. Stock Name (Company Name) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="stockName"
                value={formData.stockName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Example: TCS, Reliance, HDFC Bank"
              />
              {errors.stockName && <p className="text-red-500 text-sm mt-1">{errors.stockName}</p>}
              <p className="text-amber-600 text-sm mt-1">⚠️ Once submitted, stock name cannot be changed</p>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                6. Stock Exchange <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2">
                {['NSE', 'BSE', 'Both'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      name="stockExchange"
                      value={option}
                      checked={formData.stockExchange === option}
                      onChange={handleInputChange}
                      className="mr-3 w-4 h-4"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
              {errors.stockExchange && <p className="text-red-500 text-sm mt-1">{errors.stockExchange}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                7. Sector (if known) <span className="text-gray-500 text-sm">(Optional)</span>
              </label>
              <input
                type="text"
                name="sector"
                value={formData.sector}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Example: IT, Banking, FMCG"
              />
            </div>
          </div>

          {/* SECTION 3: Analysis Preference */}
          <div className="mb-8 pb-6 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 3: Analysis Preference <span className="text-gray-500 text-sm">(Optional but Professional)</span></h3>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">8. Purpose of Analysis</label>
              <div className="space-y-2">
                {['Long-term investment', 'Short-term understanding', 'Educational purpose', 'Just research'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      name="purposeOfAnalysis"
                      value={option}
                      checked={formData.purposeOfAnalysis === option}
                      onChange={handleInputChange}
                      className="mr-3 w-4 h-4"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                9. Do you want comparison with another stock?
              </label>
              <div className="space-y-2">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      name="wantComparison"
                      value={option}
                      checked={formData.wantComparison === option}
                      onChange={handleInputChange}
                      className="mr-3 w-4 h-4"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {formData.wantComparison === 'Yes' && (
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  10. Second Stock Name for Comparison <span className="text-gray-500 text-sm">(Optional)</span>
                </label>
                <input
                  type="text"
                  name="secondStockName"
                  value={formData.secondStockName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter second stock name"
                />
              </div>
            )}
          </div>

          {/* SECTION 4: Service Confirmation */}
          <div className="mb-8 pb-6 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 4: Service Confirmation</h3>

            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="deliveryTimeConfirm"
                  checked={formData.deliveryTimeConfirm}
                  onChange={handleInputChange}
                  className="mr-3 w-4 h-4"
                />
                <span className="text-gray-700 font-semibold">
                  11. Delivery Time Confirmation <span className="text-red-500">*</span>
                </span>
              </label>
              <p className="text-gray-600 ml-7 mt-1">
                I understand that the report will be delivered within 60 minutes after payment
              </p>
              {errors.deliveryTimeConfirm && <p className="text-red-500 text-sm mt-1">{errors.deliveryTimeConfirm}</p>}
            </div>

            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="pricingAcknowledge"
                  checked={formData.pricingAcknowledge}
                  onChange={handleInputChange}
                  className="mr-3 w-4 h-4"
                />
                <span className="text-gray-700 font-semibold">
                  12. Pricing Acknowledgement <span className="text-red-500">*</span>
                </span>
              </label>
              <p className="text-gray-600 ml-7 mt-1">
                I understand that the service starts from ₹29 and final price depends on plan
              </p>
              {errors.pricingAcknowledge && <p className="text-red-500 text-sm mt-1">{errors.pricingAcknowledge}</p>}
            </div>
          </div>

          {/* SECTION 5: Terms & Conditions */}
          <div className="mb-8 pb-6 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 5: Terms, Policy & Disclaimer (VERY IMPORTANT)</h3>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-gray-800 mb-3">13. Terms & Conditions Agreement <span className="text-red-500">*</span></h4>

              <div className="space-y-3">
                {[
                  { key: 'stockNameChange', text: 'I understand that stock name cannot be changed once the process starts' },
                  { key: 'noRefund', text: 'I agree that no refund will be provided after payment' },
                  { key: 'educationalPurpose', text: 'I understand that this report is only for educational & informational purposes' },
                  { key: 'noBuySellRec', text: 'I agree that Your Analyser does NOT give Buy/Sell recommendations' },
                ].map((item) => (
                  <label key={item.key} className="flex items-start">
                    <input
                      type="checkbox"
                      name={`terms_${item.key}`}
                      checked={formData.termsCheckboxes[item.key as keyof typeof formData.termsCheckboxes]}
                      onChange={handleInputChange}
                      className="mr-3 w-4 h-4 mt-1"
                    />
                    <span className="text-gray-700">{item.text}</span>
                  </label>
                ))}
              </div>
              {errors.terms && <p className="text-red-500 text-sm mt-3">{errors.terms}</p>}
            </div>
          </div>

          {/* SECTION 6: Final Confirmation */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔹 SECTION 6: Final Confirmation</h3>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">14. Preferred Contact Mode</label>
              <div className="space-y-2">
                {['WhatsApp', 'Email'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      name="preferredContact"
                      value={option}
                      checked={formData.preferredContact === option}
                      onChange={handleInputChange}
                      className="mr-3 w-4 h-4"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                15. Any specific question or note <span className="text-gray-500 text-sm">(Optional)</span>
              </label>
              <textarea
                name="specificQuestion"
                value={formData.specificQuestion}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Enter any specific questions or notes..."
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition duration-200"
          >
            Submit Form
          </button>
        </form>
      </div>
    </div>
  );
}
