export type TransferScenario = 'same_rto' | 'different_rto_same_state' | 'interstate';

export type HypothecationStatus = 'cleared' | 'active' | 'unknown';

export type VehicleTransferState =
  | 'identify_scenario'
  | 'identify_hypothecation'
  | 'identify_state'
  | 'verify_requirements'
  | 'guide_user'
  | 'complete'
  | 'blocked';

export type RequirementConfidence = 'official' | 'state_specific' | 'rto_specific' | 'needs_verification';

export interface VehicleTransferForm {
  name: string;
  purpose: string;
  source: string;
  confidence: RequirementConfidence;
}

export interface VehicleTransferDocument {
  name: string;
  purpose: string;
  required: boolean;
  source: string;
  confidence: RequirementConfidence;
}

export interface VehicleTransferFee {
  name: string;
  amount?: number;
  currency?: string;
  description: string;
  source: string;
  confidence: RequirementConfidence;
}

export interface VehicleTransferStep {
  order: number;
  title: string;
  description: string;
  source: string;
  confidence: RequirementConfidence;
}

export interface VehicleTransferRequirements {
  scenario: TransferScenario;
  hypothecation: HypothecationStatus;
  stateOrUt: string;

  forms: VehicleTransferForm[];
  documents: VehicleTransferDocument[];
  fees: VehicleTransferFee[];
  steps: VehicleTransferStep[];

  officialSources: string[];
  notes: string[];
}

export interface VehicleTransferContext {
  scenario?: TransferScenario;
  hypothecation?: HypothecationStatus;
  stateOrUt?: string;
}

export interface VehicleTransferWorkflow {
  state: VehicleTransferState;
  context: VehicleTransferContext;
}
