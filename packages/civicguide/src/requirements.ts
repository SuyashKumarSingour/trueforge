import type { VehicleTransferContext, VehicleTransferRequirements } from './domain/vehicle-transfer';

export function resolveVehicleTransferRequirements(
  context: VehicleTransferContext,
): VehicleTransferRequirements | undefined {
  if (context.scenario === undefined || context.hypothecation === undefined || context.stateOrUt === undefined) {
    return undefined;
  }

  if (context.stateOrUt.trim().toLowerCase() !== 'madhya pradesh') {
    return {
      scenario: context.scenario,
      hypothecation: context.hypothecation,
      stateOrUt: context.stateOrUt,
      forms: [],
      documents: [],
      fees: [],
      steps: [],
      officialSources: [],
      notes: ['State-specific requirements have not been verified for this State/UT yet.'],
    };
  }

  return {
    scenario: context.scenario,
    hypothecation: context.hypothecation,
    stateOrUt: context.stateOrUt,

    forms: [
      {
        name: 'Form 29',
        purpose: 'Notice of transfer of ownership of a motor vehicle.',
        source: 'https://parivahan.gov.in/parivahan/sites/default/files/DownloadForm/form%2029.pdf',
        confidence: 'official',
      },
      {
        name: 'Form 30',
        purpose: 'Application/intimation for transfer of ownership of a motor vehicle.',
        source: 'https://parivahan.gov.in/parivahan/sites/default/files/DownloadForm/form%2030.pdf',
        confidence: 'official',
      },
    ],

    documents: [
      {
        name: 'Certificate of Registration (RC)',
        purpose: 'Existing registration certificate for the vehicle.',
        required: true,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
      {
        name: 'Certificate of Insurance',
        purpose: 'Current vehicle insurance certificate.',
        required: true,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
      {
        name: 'Pollution Under Control (PUC) Certificate',
        purpose: 'Current PUC certificate for the vehicle.',
        required: false,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'state_specific',
      },
      {
        name: 'PAN Card / Form 60',
        purpose: 'PAN card or Form 60, where applicable.',
        required: false,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'state_specific',
      },
      {
        name: 'Proof of Address',
        purpose: 'Proof of the transferee address.',
        required: true,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
      {
        name: 'Passport-size Photograph',
        purpose: 'Photograph of the applicant, where required.',
        required: false,
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'state_specific',
      },
    ],
    fees: [],
    steps: [
      {
        order: 1,
        title: 'Seller initiates the transfer of ownership',
        description:
          'The seller starts the Transfer of Ownership application using the VAHAN vehicle services. The official VAHAN instructions state that the seller must initiate the application before the buyer continues.',
        source: 'https://www.staging.parivahan.gov.in/vahanservice/vahan/ui/uploadDoc/form_upload_docs.xhtml',
        confidence: 'official',
      },
      {
        order: 2,
        title: 'Seller reports the transfer using Form 29',
        description:
          'The transferor reports the transfer of ownership to the concerned registering authorities using Form 29.',
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
      {
        order: 3,
        title: 'Buyer applies using Form 30',
        description:
          'For a vehicle registered within the same State, the transferee applies for transfer of ownership in Form 30 within fourteen days of the transfer.',
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
      {
        order: 4,
        title: 'Complete the online transfer workflow',
        description:
          'Continue the VAHAN Transfer of Ownership service, provide the requested vehicle and insurance details, and upload the required supporting documents.',
        source: 'https://www.staging.parivahan.gov.in/vahaneservice/usermanual/selectedservice/transferOfOwnerShip/',
        confidence: 'official',
      },
      {
        order: 5,
        title: 'Pay the applicable fee and tax',
        description:
          'Pay the applicable transfer fee and tax. The exact amount is not encoded here because it can depend on the applicable rules and vehicle details.',
        source: 'https://mparivahan.parivahan.gov.in/mstatic/english/rc-info-ownership.html',
        confidence: 'official',
      },
    ],

    officialSources: ['https://parivahan.gov.in/'],

    notes: [
      'Forms 29 and 30 are nationally applicable ownership-transfer forms.',
      'State/RTO-specific documents, fees, appointment requirements, and processing steps still need verification.',
    ],
  };
}
