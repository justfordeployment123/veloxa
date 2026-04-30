import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Test user
  const user = await prisma.user.upsert({
    where: { deviceId: 'seed-device-001' },
    update: {},
    create: {
      deviceId: 'seed-device-001',
      email: 'dev@veloxa.app',
    },
  })

  // Premium entitlement for test user
  await prisma.entitlement.upsert({
    where: { userId_source: { userId: user.id, source: 'manual' } },
    update: {},
    create: {
      userId: user.id,
      tier: 'premium',
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      source: 'manual',
    },
  })

  // TP-Link router vendor + block guide
  const tplink = await prisma.routerVendor.upsert({
    where: { id: 'vendor-tplink' },
    update: {},
    create: {
      id: 'vendor-tplink',
      name: 'TP-Link',
      ouiPrefixes: ['A4:C3:F0', 'B0:4E:26', '50:C7:BF', 'AC:84:C6'],
    },
  })

  await prisma.blockGuide.upsert({
    where: { id: 'guide-tplink-001' },
    update: {},
    create: {
      id: 'guide-tplink-001',
      routerVendorId: tplink.id,
      title: 'Block a device on TP-Link router',
      adminUrl: 'http://192.168.0.1',
      steps: [
        { order: 1, instruction: 'Open a browser and go to http://192.168.0.1' },
        { order: 2, instruction: 'Log in with your admin credentials (default: admin / admin)' },
        { order: 3, instruction: 'Go to Advanced → Security → Access Control' },
        { order: 4, instruction: 'Enable Access Control and set it to Blacklist mode' },
        { order: 5, instruction: 'Click "Add" and enter the MAC address of the device to block' },
        { order: 6, instruction: 'Click Save. The device will be disconnected immediately.' },
      ],
    },
  })

  // Netgear router vendor + block guide
  const netgear = await prisma.routerVendor.upsert({
    where: { id: 'vendor-netgear' },
    update: {},
    create: {
      id: 'vendor-netgear',
      name: 'Netgear',
      ouiPrefixes: ['20:E5:2A', '9C:3D:CF', 'A0:40:A0', 'C0:FF:D4'],
    },
  })

  await prisma.blockGuide.upsert({
    where: { id: 'guide-netgear-001' },
    update: {},
    create: {
      id: 'guide-netgear-001',
      routerVendorId: netgear.id,
      title: 'Block a device on Netgear router',
      adminUrl: 'http://routerlogin.net',
      steps: [
        { order: 1, instruction: 'Open a browser and go to http://routerlogin.net or http://192.168.1.1' },
        { order: 2, instruction: 'Log in with admin credentials' },
        { order: 3, instruction: 'Go to Advanced → Security → Access Control' },
        { order: 4, instruction: 'Select "Turn on Access Control"' },
        { order: 5, instruction: 'Choose "Block all new devices from connecting" then add the device MAC' },
        { order: 6, instruction: 'Click Apply to save.' },
      ],
    },
  })

  console.log('Seed complete. User id:', user.id)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
