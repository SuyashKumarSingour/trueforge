import { resolveVehicleTransferRequirements } from './requirements';
import {
  createVehicleTransferWorkflow,
  getNextState,
  setHypothecationStatus,
  setStateOrUt,
  setTransferScenario,
} from './workflows/vehicle-transfer/workflow';

export function startVehicleTransfer() {
  return createVehicleTransferWorkflow();
}

export function understandVehicleTransferRequest(message: string) {
  const normalized = message.toLowerCase();

  const isVehicleTransfer =
    normalized.includes('used car') ||
    normalized.includes('used vehicle') ||
    normalized.includes('transfer') ||
    normalized.includes('ownership') ||
    normalized.includes('registration');

  if (!isVehicleTransfer) {
    return {
      understood: false,
      message: 'I can currently help with transferring ownership of a used vehicle.',
    };
  }

  return {
    understood: true,
    intent: 'vehicle_ownership_transfer' as const,
    message: 'I understand that you want to transfer ownership of a used vehicle.',
  };
}

export function getNextQuestion(workflow: ReturnType<typeof startVehicleTransfer>) {
  switch (workflow.state) {
    case 'identify_scenario':
      return {
        type: 'choice' as const,
        question: 'Where is the vehicle currently registered relative to your new RTO?',
        options: [
          {
            value: 'same_rto',
            label: 'Same RTO',
          },
          {
            value: 'different_rto_same_state',
            label: 'Different RTO, same State',
          },
          {
            value: 'interstate',
            label: 'Different State',
          },
        ],
      };

    case 'identify_hypothecation':
      return {
        type: 'choice' as const,
        question: 'Does the vehicle currently have an active bank loan or hypothecation on the RC?',
        options: [
          {
            value: 'cleared',
            label: 'No active loan / hypothecation cleared',
          },
          {
            value: 'active',
            label: 'Yes, an active loan exists',
          },
          {
            value: 'unknown',
            label: "I'm not sure",
          },
        ],
      };

    case 'identify_state':
      return {
        type: 'text' as const,
        question: 'Which State or Union Territory is the vehicle transfer taking place in?',
      };

    case 'verify_requirements':
      return {
        type: 'info' as const,
        message: 'The basic transfer details are collected. CivicGuide can now determine the applicable requirements.',
      };

    case 'guide_user':
      return {
        type: 'info' as const,
        message: 'CivicGuide is ready to guide you through the next step.',
      };

    case 'complete':
      return {
        type: 'complete' as const,
        message: 'The vehicle transfer workflow is complete.',
      };

    case 'blocked':
      return {
        type: 'blocked' as const,
        message: 'CivicGuide has stopped because the workflow could not be verified safely.',
      };
  }
}

export function applyScenario(
  workflow: ReturnType<typeof startVehicleTransfer>,
  scenario: Parameters<typeof setTransferScenario>[1],
) {
  return setTransferScenario(workflow, scenario);
}

export function applyHypothecation(
  workflow: ReturnType<typeof startVehicleTransfer>,
  status: Parameters<typeof setHypothecationStatus>[1],
) {
  return setHypothecationStatus(workflow, status);
}

export function applyStateOrUt(workflow: ReturnType<typeof startVehicleTransfer>, stateOrUt: string) {
  return setStateOrUt(workflow, stateOrUt);
}

// Small local demonstration of the real interaction flow.
let workflow = startVehicleTransfer();

console.log('CivicGuide');
console.log('State:', getNextState(workflow));
console.log('Next:', getNextQuestion(workflow));

workflow = applyScenario(workflow, 'different_rto_same_state');

console.log('\nAfter scenario');
console.log('State:', getNextState(workflow));
console.log('Next:', getNextQuestion(workflow));

workflow = applyHypothecation(workflow, 'cleared');

console.log('\nAfter hypothecation');
console.log('State:', getNextState(workflow));
console.log('Next:', getNextQuestion(workflow));

workflow = applyStateOrUt(workflow, 'Madhya Pradesh');

console.log('\nAfter State/UT');
console.log('State:', getNextState(workflow));
console.log('Next:', getNextQuestion(workflow));

const requirements = resolveVehicleTransferRequirements(workflow.context);

console.log('\nResolved Requirements');
console.log(requirements);
