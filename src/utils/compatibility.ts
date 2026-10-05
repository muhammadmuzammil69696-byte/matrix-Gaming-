import { RigBuild, CompatibilityCheck } from '../types/index.ts';

export function calculateRigCompatibility(build: RigBuild): CompatibilityCheck {
  const issues: string[] = [];

  // 1. Socket Compatibility (CPU vs Motherboard)
  let socketMatch = {
    compatible: true,
    message: 'Socket types match.',
  };

  if (build.cpu && build.motherboard) {
    const cpuSocket = build.cpu.specs.socketType;
    const moboSocket = build.motherboard.specs.socketType;

    if (cpuSocket && moboSocket && cpuSocket !== moboSocket) {
      socketMatch = {
        compatible: false,
        message: `Incompatible Sockets: ${build.cpu.name} uses ${cpuSocket}, but ${build.motherboard.name} has a ${moboSocket} socket. They cannot be mounted together.`,
      };
      issues.push(socketMatch.message);
    } else if (cpuSocket && moboSocket) {
      socketMatch = {
        compatible: true,
        message: `Socket Matched: Both processor and motherboard operate on the ${cpuSocket} platform.`,
      };
    }
  } else {
    socketMatch = {
      compatible: true,
      message: 'Select both a Processor and Motherboard to verify socket pin compatibility.',
    };
  }

  // 2. Form Factor Compatibility (Motherboard vs Case)
  let formFactorMatch = {
    compatible: true,
    message: 'Form factor fits chassis.',
  };

  if (build.motherboard && build.case) {
    const moboForm = build.motherboard.specs.formFactor;
    const caseSupported = build.case.specs.supportedFormFactors || [];

    if (moboForm && caseSupported.length > 0 && !caseSupported.includes(moboForm)) {
      formFactorMatch = {
        compatible: false,
        message: `Chassis Size Conflict: The motherboard is ${moboForm}, but ${build.case.name} only accommodates [${caseSupported.join(', ')}].`,
      };
      issues.push(formFactorMatch.message);
    } else if (moboForm) {
      formFactorMatch = {
        compatible: true,
        message: `Chassis Fit Confirmed: ${moboForm} motherboard fits inside ${build.case.name}.`,
      };
    }
  }

  // 3. GPU Clearance Check
  let gpuClearanceMatch = {
    compatible: true,
    message: 'GPU length is within case dimensions.',
  };

  if (build.gpu && build.case) {
    const gpuLen = build.gpu.specs.gpuLengthMm || 300;
    const maxCaseGpu = build.case.specs.maxGpuLengthMm || 400;

    if (gpuLen > maxCaseGpu) {
      gpuClearanceMatch = {
        compatible: false,
        message: `GPU Clearance Error: Selected graphics card is ${gpuLen}mm long, which exceeds the case clearance limit of ${maxCaseGpu}mm.`,
      };
      issues.push(gpuClearanceMatch.message);
    } else {
      const clearanceLeft = maxCaseGpu - gpuLen;
      gpuClearanceMatch = {
        compatible: true,
        message: `GPU Fits: ${gpuLen}mm card has ${clearanceLeft}mm buffer inside ${build.case.name}.`,
      };
    }
  }

  // 4. Power Draw & PSU Calculator (PRD: Sum CPU + GPU TDP, add 150W safety buffer)
  const cpuTdp = build.cpu?.specs.tdp || 0;
  const gpuTdp = build.gpu?.specs.tdp || 0;
  const systemBaseOverhead = (build.ram ? 15 : 0) + (build.storage ? 10 : 0) + (build.cooler ? 25 : 0) + 20; // fans + chipset
  const totalSystemTdp = cpuTdp + gpuTdp + systemBaseOverhead;
  const recommendedWattage = totalSystemTdp > 0 ? totalSystemTdp + 150 : 0; // +150W safety buffer as specified in PRD

  const selectedWattage = build.psu?.specs.wattage || 0;
  const safetyHeadroom = selectedWattage - totalSystemTdp;

  let psuWattageMatch = {
    compatible: true,
    message: 'Adequate power capacity.',
    totalSystemTdp,
    recommendedWattage,
    selectedWattage,
    safetyHeadroom,
  };

  if (build.psu && recommendedWattage > 0) {
    if (selectedWattage < totalSystemTdp) {
      psuWattageMatch.compatible = false;
      psuWattageMatch.message = `Critical Power Deficit: System TDP is ~${totalSystemTdp}W, but the selected PSU is only ${selectedWattage}W. The rig will shut down under load.`;
      issues.push(psuWattageMatch.message);
    } else if (selectedWattage < recommendedWattage) {
      psuWattageMatch.compatible = false;
      psuWattageMatch.message = `Insufficient Safety Buffer: System TDP is ~${totalSystemTdp}W. Minimum recommended PSU is ${recommendedWattage}W (+150W buffer), but selected is ${selectedWattage}W.`;
      issues.push(psuWattageMatch.message);
    } else {
      psuWattageMatch.compatible = true;
      psuWattageMatch.message = `Safe Power Delivery: ${selectedWattage}W PSU provides healthy ${safetyHeadroom}W headroom above ~${totalSystemTdp}W max load.`;
    }
  } else if (!build.psu && recommendedWattage > 0) {
    psuWattageMatch.message = `Estimated system power draw is ~${totalSystemTdp}W. Recommended PSU: At least ${recommendedWattage}W.`;
  }

  return {
    isCompatible: issues.length === 0,
    socketMatch,
    formFactorMatch,
    gpuClearanceMatch,
    psuWattageMatch,
    allIssues: issues,
  };
}

export function calculateRigTotalPKR(build: RigBuild): number {
  let total = 0;
  if (build.cpu) total += build.cpu.pricePKR;
  if (build.gpu) total += build.gpu.pricePKR;
  if (build.motherboard) total += build.motherboard.pricePKR;
  if (build.ram) total += build.ram.pricePKR;
  if (build.storage) total += build.storage.pricePKR;
  if (build.cooler) total += build.cooler.pricePKR;
  if (build.psu) total += build.psu.pricePKR;
  if (build.case) total += build.case.pricePKR;
  if (build.peripherals) {
    build.peripherals.forEach(p => {
      total += p.pricePKR;
    });
  }
  return total;
}
