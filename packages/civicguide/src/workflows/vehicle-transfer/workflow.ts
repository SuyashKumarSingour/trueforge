import {
  type HypothecationStatus,
  type TransferScenario,
  type VehicleTransferContext,
  type VehicleTransferState,
  type VehicleTransferWorkflow,
} from '../../domain/vehicle-transfer';

export function createVehicleTransferWorkflow(): VehicleTransferWorkflow {
  return {
    state: 'identify_scenario',
    context: {},
  };
}

export function setTransferScenario(
  workflow: VehicleTransferWorkflow,
  scenario: TransferScenario,
): VehicleTransferWorkflow {
  if (workflow.state !== 'identify_scenario') {
    return workflow;
  }

  return {
    state: 'identify_hypothecation',
    context: {
      ...workflow.context,
      scenario,
    },
  };
}

export function setHypothecationStatus(
  workflow: VehicleTransferWorkflow,
  hypothecation: HypothecationStatus,
): VehicleTransferWorkflow {
  if (workflow.state !== 'identify_hypothecation') {
    return workflow;
  }

  return {
    state: 'identify_state',
    context: {
      ...workflow.context,
      hypothecation,
    },
  };
}

export function setStateOrUt(workflow: VehicleTransferWorkflow, stateOrUt: string): VehicleTransferWorkflow {
  if (workflow.state !== 'identify_state') {
    return workflow;
  }

  const normalizedState = stateOrUt.trim();

  if (normalizedState === '') {
    return workflow;
  }

  return {
    state: 'verify_requirements',
    context: {
      ...workflow.context,
      stateOrUt: normalizedState,
    },
  };
}

export function blockWorkflow(workflow: VehicleTransferWorkflow): VehicleTransferWorkflow {
  return {
    ...workflow,
    state: 'blocked',
  };
}

export function completeWorkflow(workflow: VehicleTransferWorkflow): VehicleTransferWorkflow {
  return {
    ...workflow,
    state: 'complete',
  };
}

export function getNextState(workflow: VehicleTransferWorkflow): VehicleTransferState {
  return workflow.state;
}

export function getWorkflowContext(workflow: VehicleTransferWorkflow): VehicleTransferContext {
  return workflow.context;
}
