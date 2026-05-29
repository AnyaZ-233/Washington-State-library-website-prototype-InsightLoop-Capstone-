import { Monitor, Wifi, Camera, HelpCircle, Phone } from 'lucide-react';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface TechnicalRequirementsProps {
  onNavigate: (page: Page) => void;
}

export function TechnicalRequirements({ onNavigate }: TechnicalRequirementsProps) {
  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-4">
            Technical Requirements
          </h1>
          <p className="text-xl text-gray-200">
            Everything you need to know before taking your certification exam
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-green-100 to-green-50 border-3 border-green-600 rounded-2xl p-8 mb-12 text-center">
          <h2 className="text-3xl md:text-4xl mb-4 text-green-900">
            Congratulations, You're Ready to Test!
          </h2>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Create a Certiport Account</h2>
          <p className="text-lg text-gray-700 mb-4">
            You will create a free Account in Certiport in order to take your exam. If you have issues with this, please contact Certiport directly at{' '}
            <a href="tel:1-888-999-9830" className="text-[#2a616c] hover:text-[#f8ab5e] font-semibold">
              1-888-999-9830
            </a>
            .
          </p>
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-4">
            <p className="text-lg">
              <strong>If you are under the age of 18:</strong> Please fill out and include a signed Certiport Parental Consent Form available in the portal.
            </p>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Exam Environment</h2>
          <p className="text-lg mb-6 text-gray-700">
            Exams are proctored remotely using <strong>Certiport Exams From Home Testing System</strong>. Certiport owns the virtual computers and is not owned by the proctoring service.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                <Monitor className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-[#242323]">Testing Location</h3>
                <p className="text-gray-700">
                  Certiport requests that patrons prepare to test in a quiet area with a stable internet connection. Testers must be seated at a flat-surfaced table or desk, such as a kitchen table or clean desk.
                </p>
                <p className="text-gray-700 mt-2">
                  <strong>Important:</strong> Testers are not permitted to test from a bed (unless medically required) or while inside a motor vehicle.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                <Camera className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-[#242323]">Camera Required</h3>
                <p className="text-gray-700">
                  A camera is required for the Zoom check-in: a webcam or smartphone camera.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                <Wifi className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-[#242323]">Power & Connectivity</h3>
                <p className="text-gray-700">
                  The computer must be plugged into a charger for the entire exam duration.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-6 mt-6">
            <p className="text-lg text-blue-900">
              <strong>Good News:</strong> You are not required to have Microsoft Office, or other software installed to take that exam type. All software required for the exam is installed on the virtual test computer.
            </p>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Technical Requirements</h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Computer:</strong> A computer capable of running Exams from Home is required. You can use a PC Laptop or Desktop, a Macbook or Mac Desktop, or a ChromeBook. No other devices, including smartphones, tablets, or Linux computers, can be used.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Operating System:</strong> Laptop or Desktop with Windows 10, Windows 11, or Mac OS X Monterey 12.x or higher. Chromebook with a current operating system (OS).
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Language:</strong> The language of the OS on your computer must match the exam language you are scheduled to take.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Input Devices:</strong> Full keyboard and a 2-button mouse.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Screen Resolution:</strong> Recommended minimum screen resolution of 1280 x 800.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Browsers:</strong> The preferred internet browsers are Chrome, Edge, and Safari. You will need the ability to download and execute a program file from your browser.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Webcam:</strong> Required to check your Photo ID. You can use any valid government-issued ID, school ID, work badge, etc.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-lg text-gray-700">
                <strong>Internet Speed:</strong> A bandwidth download speed of at least 10Mbps.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="text-[#f8ab5e]" size={32} />
            <h2 className="text-3xl text-[#242323]">Accommodations</h2>
          </div>

          <p className="text-lg text-gray-700 mb-4">
            Proctors will provide candidates the link to apply for any needed accommodation:{' '}
            <a
              href="https://certiport.pearsonvue.com/Educator-resources/Exam-policies/Administration"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2a616c] hover:text-[#f8ab5e] underline break-all"
            >
              https://certiport.pearsonvue.com/Educator-resources/Exam-policies/Administration
            </a>
          </p>

          <div className="space-y-4 mb-6">
            <p className="text-lg text-gray-700">
              Certiport does not publicly share the complete list of requests that can be approved. It is on a case-by-case basis. Candidates may be approved for medical, physical, and emotional disabilities. They can also be approved if English is a second language and the selected exam is unavailable in their first language.
            </p>

            <p className="text-lg text-gray-700">
              The accommodation process is between Certiport and the patron only. The approval process takes <strong>6-10 business days</strong>. The approval documents will be emailed directly to the patron. The document will contain the expiration date of the accommodation and the length of the time extension. Most candidates are approved for 100% additional time.
            </p>

            <p className="text-lg text-gray-700">
              Once the paperwork is submitted, the patron must contact Certiport at <strong>1-888-999-9830</strong> for status checks.
            </p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
            <p className="text-lg">
              <strong>Important:</strong> Accommodations are applied to the patron Certiport username and cannot be transferred to a new Certiport username without the assistance of Certiport. If a patron applies for an accommodation and creates a new Certiport username, the accommodation will not apply to the new Certiport account.
            </p>
          </div>

          <p className="text-lg text-gray-600 mt-4 italic">
            Proctoring staff will not discuss the patron's needs directly with them for privacy purposes.
          </p>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Phone className="text-[#2a616c]" size={32} />
            <h2 className="text-3xl text-[#242323]">Technical Support & Backup</h2>
          </div>

          <p className="text-lg text-gray-700">
            Contact information for your proctoring session will be provided when your session is approved. All day-of support is provided by Soar Proctoring.
          </p>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('learning-resources')}
            className="inline-flex items-center gap-2 bg-[#2a616c] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#1a4a54] transition-colors border-3 border-black"
          >
            Learn How to Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
