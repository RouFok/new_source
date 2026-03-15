controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (shootCooldown) {
        return
    }
    target = findClosestEnemy(player2)
    if (!(target)) {
        return
    }
    dx = target.x - player2.x
    dy = target.y - player2.y
    dist = Math.sqrt(dx * dx + dy * dy)
    if (dist == 0) {
        return
    }
    speed = 140
    vx = dx / dist * speed
    vy = dy / dist * speed
    bullet = sprites.createProjectileFromSprite(img`
        . . . . 
        . 5 5 . 
        5 5 5 5 
        . 5 5 . 
        . . . . 
        `, player2, vx, vy)
    bullet.setFlag(SpriteFlag.DestroyOnWall, true)
    shootCooldown = true
    pause(600)
    shootCooldown = false
})
function updateWaveLabel () {
    waveLabel.sayText("Wave: " + wave)
}
function startNewWave () {
    zombiesAlive = 0
    for (let index = 0; index < zombiesToSpawnThisWave; index++) {
        spawnZombie()
        pause(600 + Math.randomRange(0, 800))
    }
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (bullet, zomb) {
    dmg = DAMAGE_PER_SHOT + Math.randomRange(0 - DAMAGE_VARIATION, DAMAGE_VARIATION)
    let currentHp = zomb.data.hp as number
currentHp += 0 - dmg
    zomb.data.hp = currentHp
if (currentHp <= 0) {
        zomb.destroy(effects.disintegrate, 200)
        zombiesAlive += 0 - 1
        info.changeScoreBy(1)
        checkWaveComplete()
    }
    bullet.destroy()
})
function findClosestEnemy (source: Sprite) {
    enemies = sprites.allOfKind(SpriteKind.Enemy)
    if (enemies.length == 0) {
        return null
    }
    minDist = 10000
    for (let enemy of enemies) {
        dx2 = enemy.x - source.x
        dy2 = enemy.y - source.y
        dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)
        if (dist2 < minDist) {
            minDist = dist2
            closest = enemy
        }
    }
    return closest
}
info.onLifeZero(function () {
    game.over(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, z) {
    info.changeLifeBy(-1)
    z.destroy(effects.fire, 300)
    zombiesAlive += 0 - 1
    player2.setPosition(80, 60)
    checkWaveComplete()
})
function spawnZombie () {
    if (zombiesAlive >= maxZombies) {
        return
    }
    zombiesAlive += 1
    z = sprites.create(assets.image`dolbaeb`, SpriteKind.Enemy)
    multiplier = 1.05 ** (wave - 1)
    hp = Math.round(BASE_HP * multiplier)
    z.data.hp = hp
side = Math.randomRange(0, 3)
    if (side == 0) {
        z.setPosition(Math.randomRange(20, mapWidth - 20), -20)
    } else if (side == 1) {
        z.setPosition(mapWidth + 20, Math.randomRange(20, mapHeight - 20))
    } else if (side == 2) {
        z.setPosition(Math.randomRange(20, mapWidth - 20), mapHeight + 20)
    } else {
        z.setPosition(-20, Math.randomRange(20, mapHeight - 20))
    }
    z.follow(player2, 40 + wave * 4)
}
function checkWaveComplete () {
    if (zombiesAlive <= 0) {
        wave += 1
        updateWaveLabel()
        zombiesToSpawnThisWave = Math.round(zombiesToSpawnThisWave * 1.25)
        game.splash("Wave " + wave, "Prepare yourself!")
        pause(2500)
        startNewWave()
    }
}
let side = 0
let hp = 0
let multiplier = 0
let z: Sprite = null
let closest: Sprite = null
let dist2 = 0
let dy2 = 0
let dx2 = 0
let minDist = 0
let enemies: Sprite[] = []
let dmg = 0
let zombiesAlive = 0
let bullet: Sprite = null
let vy = 0
let vx = 0
let speed = 0
let dist = 0
let dy = 0
let dx = 0
let target: Sprite = null
let shootCooldown = false
let waveLabel: Sprite = null
let player2: Sprite = null
let mapHeight = 0
let mapWidth = 0
let DAMAGE_VARIATION = 0
let DAMAGE_PER_SHOT = 0
let BASE_HP = 0
let maxZombies = 0
let zombiesToSpawnThisWave = 0
let wave = 0
wave = 1
zombiesToSpawnThisWave = 5
maxZombies = 50
BASE_HP = 100
DAMAGE_PER_SHOT = 40
DAMAGE_VARIATION = 10
tiles.setCurrentTilemap(tilemap`map`)
mapWidth = 60 * 16
mapHeight = 60 * 16
player2 = sprites.create(assets.image`ff`, SpriteKind.Player)
player2.setPosition(80, 60)
controller.moveSprite(player2, 90, 90)
player2.setStayInScreen(false)
scene.cameraFollowSprite(player2)
info.setLife(5)
info.setScore(0)
waveLabel = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Food)
waveLabel.setPosition(20, 10)
waveLabel.setFlag(SpriteFlag.RelativeToCamera, true)
waveLabel.setFlag(SpriteFlag.DestroyOnWall, false)
startNewWave()
