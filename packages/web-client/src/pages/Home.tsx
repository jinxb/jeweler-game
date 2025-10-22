import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { useGameStore } from '@/stores/gameStore'

export function Home() {
  const navigate = useNavigate()
  const initGame = useGameStore(state => state.initGame)

  const handleStartGame = (playerCount: number) => {
    initGame(playerCount)
    navigate('/game')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full space-y-6 sm:space-y-8">
        {/* Logo */}
        <div className="text-center space-y-3 sm:space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-gaming font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent leading-tight">
            💎 宝石商人
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-400">
            经典桌游，线上重现
          </p>
        </div>

        {/* 模式选择 */}
        <Card className="p-4 sm:p-6 md:p-8">
          <CardHeader className="px-0 pt-0 pb-4 sm:pb-6">
            <h2 className="text-xl sm:text-2xl font-semibold">选择游戏模式</h2>
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-4 sm:space-y-6">
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-medium text-slate-300">单机游戏</h3>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <Button onClick={() => handleStartGame(2)}>
                  2人游戏
                </Button>
                <Button onClick={() => handleStartGame(3)}>
                  3人游戏
                </Button>
                <Button onClick={() => handleStartGame(4)}>
                  4人游戏
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <Button variant="secondary" disabled className="w-full">
                在线对战（即将推出）
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 游戏规则 */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold mb-3">游戏规则</h3>
          <ul className="space-y-2 text-slate-300 text-sm sm:text-base">
            <li>• 每回合可以拿取宝石或购买卡牌</li>
            <li>• 率先达到15分的玩家获胜</li>
            <li>• 购买卡牌可获得永久加成</li>
            <li>• 满足条件的贵族会自动访问</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
