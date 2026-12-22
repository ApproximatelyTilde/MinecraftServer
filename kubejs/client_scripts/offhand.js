const LightSources = new Set([
    'minecraft:torch',
    'minecraft:soul_torch',
    'minecraft:redstone_torch',
    'minecraft:lantern',
    'minecraft:soul_lantern'
])

BlockEvents.rightClicked(InteractionEvent => {
    if (String(InteractionEvent.hand) !== 'OFF_HAND') {
        return
    }

    const HeldItemID = InteractionEvent.item.id
    if (LightSources.has(HeldItemID)) {
        InteractionEvent.cancel()
    }
})