import React, { useState } from 'react';
import { MyBetRecord, PlayerBetRow, RoundRecord } from '../types/aviator';

interface LiveBetsSidebarProps {
  livePlayers: PlayerBetRow[];
  myBets: MyBetRecord[];
  history: RoundRecord[];
  onInspectRound: (round: RoundRecord) => void;
}

type SidebarTab = 'all' | 'my' | 'top';

export const LiveBetsSidebar: React.FC<LiveBetsSidebarProps> = ({
  livePlayers,
  myBets,
  history,
  onInspectRound,
}) => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('all');

  const totalStake = livePlayers.reduce((sum, p) => sum + p.stake, 0);
  const cashedCount = livePlayers.filter((p) => p.cashedOutAt !== null).length;

  // Sort top rounds by crashPoint descending
  const topRounds = [...history]
    .sort((a, b) => b.crashPoint - a.crashPoint)
    .slice(0, 15);

  const topUserWins = [...myBets]
    .filter((b) => b.won)
    .sort((a, b) => b.payout - a.payout)
    .slice(0, 8);

  return (
    <aside className="flex flex-col rounded-xl bg-[#141822] border border-white/10 overflow-hidden h-full min-h-[400px] lg:max-h-[540px]">
      {/* Segmented Navigation Tabs */}
      <div className="p-3 border-b border-white/10">
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#0B0D12] border border-white/10"
          role="tablist"
          aria-label="Live bets feed tabs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#222838] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Bets
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'my'}
            onClick={() => setActiveTab('my')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'my'
                ? 'bg-[#222838] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            My Bets
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'top'}
            onClick={() => setActiveTab('top')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'top'
                ? 'bg-[#222838] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Top
          </button>
        </div>

        {/* Summary strip */}
        {activeTab === 'all' && (
          <div className="flex items-center justify-between mt-3 px-1 text-xs text-slate-400 font-mono-tabular">
            <span>
              {livePlayers.length} Bets · {cashedCount} Cashed
            </span>
            <span className="text-slate-200 font-semibold">
              ₹{totalStake.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        )}
        {activeTab === 'my' && (
          <div className="flex items-center justify-between mt-3 px-1 text-xs text-slate-400 font-mono-tabular">
            <span>{myBets.length} Rounds Played</span>
            <span>
              {myBets.filter((b) => b.won).length} Wins
            </span>
          </div>
        )}
        {activeTab === 'top' && (
          <div className="flex items-center justify-between mt-3 px-1 text-xs text-slate-400 font-mono-tabular">
            <span>Session High Multipliers</span>
            <span>{topRounds.length} Recorded</span>
          </div>
        )}
      </div>

      {/* Table Column Header */}
      {activeTab === 'all' && (
        <div className="grid grid-cols-[1.5fr_0.9fr_0.75fr_1fr] gap-2 px-3.5 py-2 text-[11px] font-medium text-slate-500 border-b border-white/5">
          <span>Player</span>
          <span className="text-right">Bet</span>
          <span className="text-right">Mult</span>
          <span className="text-right">Cash Out</span>
        </div>
      )}

      {activeTab === 'my' && (
        <div className="grid grid-cols-[1fr_0.9fr_0.8fr_1fr] gap-2 px-3.5 py-2 text-[11px] font-medium text-slate-500 border-b border-white/5">
          <span>Round</span>
          <span className="text-right">Stake</span>
          <span className="text-right">Result</span>
          <span className="text-right">Payout</span>
        </div>
      )}

      {/* Scrollable Feed Body */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
        {activeTab === 'all' && (
          <>
            {livePlayers.map((row) => {
              const hasCashed = row.cashedOutAt !== null;
              return (
                <div
                  key={row.id}
                  className={`grid grid-cols-[1.5fr_0.9fr_0.75fr_1fr] gap-2 items-center px-3.5 py-2 text-xs transition-colors ${
                    row.isUser
                      ? hasCashed
                        ? 'bg-emerald-500/15'
                        : 'bg-sky-500/10'
                      : hasCashed
                      ? 'bg-emerald-500/[0.07]'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ backgroundColor: row.avatarColor }}
                    >
                      {row.avatarInitials}
                    </span>
                    <span
                      className={`truncate ${
                        row.isUser ? 'font-semibold text-white' : 'text-slate-300'
                      }`}
                    >
                      {row.playerName}
                    </span>
                  </div>

                  <span className="text-right font-mono-tabular text-slate-300">
                    ₹{row.stake.toFixed(0)}
                  </span>

                  <span
                    className={`text-right font-mono-tabular font-semibold ${
                      hasCashed
                        ? (row.cashedOutAt ?? 0) >= 10
                          ? 'text-amber-400'
                          : (row.cashedOutAt ?? 0) >= 2
                          ? 'text-violet-300'
                          : 'text-sky-300'
                        : 'text-slate-600'
                    }`}
                  >
                    {hasCashed ? `${row.cashedOutAt!.toFixed(2)}x` : '-'}
                  </span>

                  <span
                    className={`text-right font-mono-tabular font-semibold ${
                      hasCashed ? 'text-emerald-400' : 'text-slate-600'
                    }`}
                  >
                    {hasCashed && row.payout !== null ? `₹${row.payout.toFixed(2)}` : '-'}
                  </span>
                </div>
              );
            })}
          </>
        )}

        {activeTab === 'my' && (
          <>
            {myBets.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <p className="text-sm font-medium text-slate-300 mb-1">No bets placed yet</p>
                <p className="text-xs text-slate-500">
                  Place a bet on either console to track your round history here.
                </p>
              </div>
            ) : (
              myBets.map((bet) => (
                <div
                  key={bet.id}
                  className={`grid grid-cols-[1fr_0.9fr_0.8fr_1fr] gap-2 items-center px-3.5 py-2.5 text-xs ${
                    bet.won ? 'bg-emerald-500/[0.06]' : ''
                  }`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono-tabular font-medium text-slate-200">
                      #{bet.roundId}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono-tabular">
                      {new Date(bet.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      })}
                    </span>
                  </div>

                  <span className="text-right font-mono-tabular text-slate-300">
                    ₹{bet.stake.toFixed(2)}
                  </span>

                  <span
                    className={`text-right font-mono-tabular font-semibold ${
                      bet.won ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {bet.won && bet.cashedOutAt
                      ? `${bet.cashedOutAt.toFixed(2)}x`
                      : `${bet.crashPoint.toFixed(2)}x`}
                  </span>

                  <span
                    className={`text-right font-mono-tabular font-semibold ${
                      bet.won ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {bet.won ? `+₹${bet.payout.toFixed(2)}` : `-₹${bet.stake.toFixed(2)}`}
                  </span>
                </div>
              ))
            )}
          </>
        )}

        {activeTab === 'top' && (
          <div className="p-3.5 flex flex-col gap-4">
            {topUserWins.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-300 mb-2">Your Biggest Wins</h3>
                <div className="divide-y divide-white/[0.05] rounded-lg border border-white/10 bg-[#0B0D12]">
                  {topUserWins.map((win) => (
                    <div
                      key={win.id}
                      className="flex items-center justify-between px-3 py-2 text-xs font-mono-tabular"
                    >
                      <span className="text-slate-400">#{win.roundId} · ₹{win.stake.toFixed(0)}</span>
                      <span className="text-amber-400 font-semibold">
                        {win.cashedOutAt?.toFixed(2)}x
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        +₹{win.payout.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold text-slate-300 mb-2">Highest Flight Multipliers</h3>
              <div className="divide-y divide-white/[0.05] rounded-lg border border-white/10 bg-[#0B0D12]">
                {topRounds.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onInspectRound(r)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono-tabular hover:bg-white/[0.04] transition-colors cursor-pointer text-left"
                  >
                    <span className="text-slate-400">Round #{r.id}</span>
                    <span
                      className={`font-bold ${
                        r.crashPoint >= 10
                          ? 'text-amber-400'
                          : r.crashPoint >= 2
                          ? 'text-violet-300'
                          : 'text-sky-300'
                      }`}
                    >
                      {r.crashPoint.toFixed(2)}x
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
