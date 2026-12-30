import React from 'react';
import { CareerState, NodeState, RootFlowGroup } from '../types/roadmap';

interface BanyanTreeProps {
  className?: string;
}

export function BanyanTreeSprite({ className = '' }: BanyanTreeProps): React.ReactElement {
  return (
    <svg
      viewBox="0 0 380 135"
      width="760"
      height="270"
      shapeRendering="crispEdges"
      className={`pixel-art select-none pointer-events-none ${className}`}
      aria-label="Pohon Beringin Rimbun 8-Bit"
    >
      {/* Wide deep forest canopy backdrop */}
      <rect x="44" y="28" width="292" height="42" fill="#052E16" />
      <rect x="24" y="38" width="332" height="28" fill="#052E16" />
      <rect x="78" y="14" width="224" height="22" fill="#052E16" />
      <rect x="118" y="4" width="144" height="14" fill="#064E3B" />

      {/* Mid canopy leaf masses */}
      <rect x="36" y="30" width="308" height="32" fill="#14532D" />
      <rect x="68" y="18" width="244" height="24" fill="#166534" />
      <rect x="108" y="8" width="164" height="16" fill="#15803D" />

      {/* Bright pixel canopy highlights */}
      <rect x="52" y="32" width="54" height="12" fill="#16A34A" />
      <rect x="128" y="12" width="124" height="10" fill="#22C55E" />
      <rect x="86" y="22" width="66" height="10" fill="#22C55E" />
      <rect x="228" y="22" width="68" height="10" fill="#16A34A" />
      <rect x="272" y="34" width="56" height="10" fill="#22C55E" />
      <rect x="156" y="8" width="68" height="6" fill="#4ADE80" />
      <rect x="98" y="24" width="26" height="4" fill="#4ADE80" />
      <rect x="252" y="24" width="28" height="4" fill="#4ADE80" />

      {/* Many hanging Banyan aerial roots (akar gantung pohon beringin) */}
      <rect x="50" y="66" width="2" height="38" fill="#4A3221" />
      <rect x="68" y="66" width="3" height="44" fill="#5C3D28" />
      <rect x="88" y="64" width="2" height="34" fill="#4A3221" />
      <rect x="108" y="64" width="4" height="48" fill="#6E4930" />
      <rect x="126" y="62" width="3" height="50" fill="#5C3D28" />
      <rect x="251" y="62" width="3" height="50" fill="#5C3D28" />
      <rect x="268" y="64" width="4" height="48" fill="#6E4930" />
      <rect x="290" y="64" width="2" height="36" fill="#4A3221" />
      <rect x="309" y="66" width="3" height="44" fill="#5C3D28" />
      <rect x="328" y="66" width="2" height="38" fill="#4A3221" />

      {/* Main wide gnarled Banyan trunk */}
      <rect x="158" y="54" width="64" height="54" fill="#3B2618" />
      <rect x="166" y="52" width="48" height="56" fill="#5C3D28" />
      <rect x="176" y="56" width="26" height="52" fill="#785035" />
      <rect x="186" y="60" width="8" height="48" fill="#8C6239" />

      {/* Thick spreading limbs */}
      <rect x="118" y="50" width="44" height="10" fill="#4A3221" />
      <rect x="92" y="44" width="32" height="8" fill="#5C3D28" />
      <rect x="218" y="50" width="44" height="10" fill="#4A3221" />
      <rect x="256" y="44" width="32" height="8" fill="#5C3D28" />

      {/* Multi-branched surface buttress roots spreading into topsoil */}
      <rect x="136" y="96" width="108" height="12" fill="#4A3221" />
      <rect x="116" y="106" width="148" height="10" fill="#5C3D28" />
      <rect x="94" y="114" width="40" height="8" fill="#3B2618" />
      <rect x="246" y="114" width="40" height="8" fill="#3B2618" />
      <rect x="142" y="114" width="24" height="16" fill="#4A3221" />
      <rect x="214" y="114" width="24" height="16" fill="#4A3221" />
      <rect x="174" y="108" width="32" height="26" fill="#6E4930" />
      <rect x="184" y="110" width="12" height="24" fill="#38BDF8" opacity="0.5" />

      {/* Ambient forest fireflies */}
      <rect x="18" y="46" width="3" height="3" fill="#FACC15" />
      <rect x="42" y="16" width="3" height="3" fill="#38BDF8" />
      <rect x="336" y="20" width="3" height="3" fill="#4ADE80" />
      <rect x="358" y="48" width="3" height="3" fill="#FACC15" />
    </svg>
  );
}

function getFlowPalette(flow: RootFlowGroup): {
  outer: string;
  inner: string;
  core: string;
} {
  switch (flow) {
    case 'foundation':
      return { outer: '#0369A1', inner: '#38BDF8', core: '#E0F2FE' };
    case 'dsa':
      return { outer: '#0F766E', inner: '#2DD4BF', core: '#CCFBF1' };
    case 'embedded':
      return { outer: '#B45309', inner: '#F59E0B', core: '#FEF3C7' };
    case 'data_ai':
      return { outer: '#6D28D9', inner: '#A78BFA', core: '#EDE9FE' };
    case 'systems_sec':
      return { outer: '#15803D', inner: '#4ADE80', core: '#DCFCE7' };
    case 'cloud_devops':
      return { outer: '#0284C7', inner: '#38BDF8', core: '#BAE6FD' };
    case 'backend':
      return { outer: '#1D4ED8', inner: '#60A5FA', core: '#DBEAFE' };
    case 'system_design':
      return { outer: '#0E7490', inner: '#22D3EE', core: '#CFFAFE' };
    case 'frontend':
      return { outer: '#16A34A', inner: '#4ADE80', core: '#F0FDF4' };
    case 'product_lead':
      return { outer: '#A16207', inner: '#FACC15', core: '#FEF9C3' };
  }
}

interface NodeSpriteProps {
  flow: RootFlowGroup;
  state: NodeState;
  size?: number;
}

export function LearningNodeSprite({
  flow,
  state,
  size = 32,
}: NodeSpriteProps): React.ReactElement {
  const isLocked = state === 'locked';
  const palette = getFlowPalette(flow);

  const outerFill = isLocked ? '#334155' : palette.outer;
  const midFill = isLocked ? '#475569' : palette.inner;
  const coreFill =
    isLocked ? '#64748B' : state === 'completed' ? '#FACC15' : palette.core;

  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className="pixel-art shrink-0"
    >
      <rect x="4" y="1" width="8" height="14" fill="#090D12" />
      <rect x="2" y="3" width="12" height="10" fill="#090D12" />
      <rect x="5" y="2" width="6" height="12" fill={outerFill} />
      <rect x="3" y="4" width="10" height="8" fill={outerFill} />
      <rect x="5" y="3" width="6" height="10" fill={midFill} />
      <rect x="4" y="5" width="8" height="6" fill={midFill} />
      <rect x="7" y="4" width="2" height="8" fill={coreFill} />
      <rect x="5" y="6" width="6" height="2" fill={coreFill} />
    </svg>
  );
}

interface CareerSpriteProps {
  sprite: 'root_heart' | 'gold_chest' | 'emerald_gem' | 'cyan_relic' | 'royal_crown';
  state: CareerState;
  size?: number;
}

export function CareerTreasureSprite({
  sprite,
  state,
  size = 40,
}: CareerSpriteProps): React.ReactElement {
  const isClaimed = state === 'claimed';

  if (sprite === 'royal_crown') {
    return (
      <svg
        viewBox="0 0 20 20"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        className="pixel-art shrink-0"
      >
        {/* Outline */}
        <rect x="2" y="5" width="16" height="11" fill="#090D12" />
        <rect x="9" y="3" width="2" height="3" fill="#090D12" />
        {/* Crown spikes */}
        <rect
          x="3"
          y="6"
          width="3"
          height="7"
          fill={isClaimed ? '#EAB308' : '#713F12'}
        />
        <rect
          x="8"
          y="4"
          width="4"
          height="9"
          fill={isClaimed ? '#FACC15' : '#854D0E'}
        />
        <rect
          x="14"
          y="6"
          width="3"
          height="7"
          fill={isClaimed ? '#EAB308' : '#713F12'}
        />
        {/* Crown body & base */}
        <rect
          x="3"
          y="10"
          width="14"
          height="5"
          fill={isClaimed ? '#CA8A04' : '#573B26'}
        />
        <rect
          x="3"
          y="13"
          width="14"
          height="2"
          fill={isClaimed ? '#FEF08A' : '#A16207'}
        />
        {/* Crown jewels */}
        <rect
          x="4"
          y="11"
          width="2"
          height="2"
          fill={isClaimed ? '#38BDF8' : '#64748B'}
        />
        <rect
          x="9"
          y="9"
          width="2"
          height="3"
          fill={isClaimed ? '#22C55E' : '#64748B'}
        />
        <rect
          x="14"
          y="11"
          width="2"
          height="2"
          fill={isClaimed ? '#38BDF8' : '#64748B'}
        />
      </svg>
    );
  }

  if (sprite === 'root_heart') {
    return (
      <svg
        viewBox="0 0 20 20"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        className="pixel-art shrink-0"
      >
        <rect x="5" y="3" width="10" height="14" fill="#090D12" />
        <rect x="3" y="5" width="14" height="10" fill="#090D12" />
        <rect
          x="6"
          y="4"
          width="8"
          height="12"
          fill={isClaimed ? '#0284C7' : '#334155'}
        />
        <rect
          x="4"
          y="6"
          width="12"
          height="8"
          fill={isClaimed ? '#38BDF8' : '#475569'}
        />
        <rect
          x="7"
          y="7"
          width="6"
          height="6"
          fill={isClaimed ? '#FACC15' : '#94A3B8'}
        />
        <rect
          x="8"
          y="8"
          width="3"
          height="3"
          fill={isClaimed ? '#FEF9C3' : '#CBD5E1'}
        />
      </svg>
    );
  }

  if (sprite === 'gold_chest') {
    return (
      <svg
        viewBox="0 0 20 20"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        className="pixel-art shrink-0"
      >
        <rect x="2" y={isClaimed ? '4' : '5'} width="16" height="13" fill="#090D12" />
        <rect
          x="3"
          y={isClaimed ? '3' : '6'}
          width="14"
          height="4"
          fill={isClaimed ? '#B45309' : '#573B26'}
        />
        <rect
          x="3"
          y={isClaimed ? '3' : '6'}
          width="14"
          height="2"
          fill={isClaimed ? '#F59E0B' : '#785035'}
        />
        {isClaimed && (
          <>
            <rect x="4" y="7" width="12" height="3" fill="#FACC15" />
            <rect x="6" y="6" width="3" height="2" fill="#FEF08A" />
            <rect x="11" y="6" width="3" height="2" fill="#38BDF8" />
          </>
        )}
        <rect x="3" y="10" width="14" height="7" fill="#78350F" />
        <rect x="4" y="11" width="12" height="5" fill="#B45309" />
        <rect
          x="3"
          y="9"
          width="14"
          height="2"
          fill={isClaimed ? '#FACC15' : '#94A3B8'}
        />
        <rect
          x="8"
          y="9"
          width="4"
          height="4"
          fill={isClaimed ? '#FDE047' : '#CBD5E1'}
        />
        <rect x="9" y="10" width="2" height="2" fill="#090D12" />
      </svg>
    );
  }

  if (sprite === 'cyan_relic') {
    return (
      <svg
        viewBox="0 0 20 20"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        className="pixel-art shrink-0"
      >
        <rect x="6" y="2" width="8" height="16" fill="#090D12" />
        <rect x="4" y="5" width="12" height="10" fill="#090D12" />
        <rect
          x="7"
          y="3"
          width="6"
          height="14"
          fill={isClaimed ? '#0284C7' : '#334155'}
        />
        <rect
          x="5"
          y="6"
          width="10"
          height="8"
          fill={isClaimed ? '#38BDF8' : '#475569'}
        />
        <rect
          x="7"
          y="7"
          width="4"
          height="4"
          fill={isClaimed ? '#E0F2FE' : '#94A3B8'}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className="pixel-art shrink-0"
    >
      <rect x="7" y="2" width="6" height="16" fill="#090D12" />
      <rect x="5" y="4" width="10" height="12" fill="#090D12" />
      <rect x="3" y="6" width="14" height="8" fill="#090D12" />
      <rect
        x="7"
        y="3"
        width="6"
        height="14"
        fill={isClaimed ? '#16A34A' : '#1E3A2B'}
      />
      <rect
        x="5"
        y="5"
        width="10"
        height="10"
        fill={isClaimed ? '#22C55E' : '#274E37'}
      />
      <rect
        x="4"
        y="7"
        width="12"
        height="6"
        fill={isClaimed ? '#4ADE80' : '#2F6344'}
      />
      <rect
        x="7"
        y="5"
        width="3"
        height="4"
        fill={isClaimed ? '#DCFCE7' : '#86EFAC'}
      />
    </svg>
  );
}

export function PadlockSprite({ size = 14 }: { size?: number }): React.ReactElement {
  return (
    <svg
      viewBox="0 0 12 12"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className="pixel-art shrink-0"
    >
      <rect x="3" y="1" width="6" height="5" fill="#94A3B8" />
      <rect x="4" y="2" width="4" height="4" fill="#0F172A" />
      <rect x="2" y="5" width="8" height="6" fill="#64748B" />
      <rect x="5" y="7" width="2" height="2" fill="#090D12" />
    </svg>
  );
}

export function CheckmarkSprite({ size = 14 }: { size?: number }): React.ReactElement {
  return (
    <svg
      viewBox="0 0 12 12"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className="pixel-art shrink-0"
    >
      <rect x="1" y="1" width="10" height="10" fill="#14532D" />
      <rect x="2" y="6" width="2" height="2" fill="#4ADE80" />
      <rect x="4" y="8" width="2" height="2" fill="#4ADE80" />
      <rect x="6" y="6" width="2" height="2" fill="#4ADE80" />
      <rect x="8" y="4" width="2" height="2" fill="#4ADE80" />
    </svg>
  );
}
