import { Provider, ValidationMetrics, ProcessingStats, DataQuality, Discrepancy } from '@/types/provider';

const specialties = [
  'Internal Medicine',
  'Family Medicine',
  'Cardiology',
  'Pediatrics',
  'Orthopedic Surgery',
  'Dermatology',
  'Psychiatry',
  'Radiology',
  'Emergency Medicine',
  'Oncology'
];

const cities = [
  { city: 'New York', state: 'NY' },
  { city: 'Los Angeles', state: 'CA' },
  { city: 'Chicago', state: 'IL' },
  { city: 'Houston', state: 'TX' },
  { city: 'Phoenix', state: 'AZ' },
  { city: 'Philadelphia', state: 'PA' },
  { city: 'San Antonio', state: 'TX' },
  { city: 'San Diego', state: 'CA' }
];

const firstNames = ['James', 'Robert', 'Michael', 'Sarah', 'Emily', 'Jennifer', 'David', 'Maria', 'Lisa', 'Daniel'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];

function generateNPI(): string {
  return '1' + Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
}

function generatePhone(): string {
  const area = Math.floor(Math.random() * 900) + 100;
  const prefix = Math.floor(Math.random() * 900) + 100;
  const line = Math.floor(Math.random() * 9000) + 1000;
  return `(${area}) ${prefix}-${line}`;
}

function generateZip(): string {
  return Math.floor(Math.random() * 90000 + 10000).toString();
}

export function generateMockProviders(count: number = 50): Provider[] {
  const providers: Provider[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const location = cities[Math.floor(Math.random() * cities.length)];
    const specialty = specialties[Math.floor(Math.random() * specialties.length)];
    const source = ['scraped', 'pdf', 'manual'][Math.floor(Math.random() * 3)] as Provider['source'];

    const statusRoll = Math.random();
    let validationStatus: Provider['validationStatus'];
    let confidenceScore: number;
    let discrepancies: Discrepancy[] | undefined;

    if (statusRoll < 0.75) {
      validationStatus = 'verified';
      confidenceScore = Math.floor(Math.random() * 10) + 90;
    } else if (statusRoll < 0.90) {
      validationStatus = 'incomplete';
      confidenceScore = Math.floor(Math.random() * 30) + 60;
    } else {
      validationStatus = 'flagged';
      confidenceScore = Math.floor(Math.random() * 40) + 20;
      discrepancies = [
        {
          field: 'Phone Number',
          sourceValue: generatePhone(),
          validatedValue: generatePhone(),
          severity: 'medium'
        }
      ];
    }

    providers.push({
      id: `prov-${i + 1}`,
      name: `Dr. ${firstName} ${lastName}`,
      npiNumber: generateNPI(),
      specialty,
      source,
      validationStatus,
      confidenceScore,
      phone: generatePhone(),
      address: `${Math.floor(Math.random() * 9999) + 1} Medical Plaza`,
      city: location.city,
      state: location.state,
      zip: generateZip(),
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@healthcare.com`,
      discrepancies,
      lastValidated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    });
  }

  return providers;
}

export function getMockMetrics(): ValidationMetrics {
  return {
    validationAccuracy: 96.8,
    costSavings: 62.3,
    activeProviders: 1247,
    fraudFlags: 23
  };
}

export function getProcessingStats(): ProcessingStats {
  return {
    manualProcessing: 120,
    aiProcessing: 12
  };
}

export function getDataQuality(): DataQuality {
  return {
    valid: 932,
    inconsistent: 292,
    fraud: 23
  };
}
