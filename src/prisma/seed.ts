import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  await prisma.userPermission.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullAccess: true,
    },
  });

  await prisma.userPermission.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      fullAccess: false,
    },
  });

  await prisma.userRole.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      groupName: 'owner',
      permissions: 1,
    },
  });

  await prisma.userRole.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      groupName: 'super admin',
      permissions: 2,
    },
  });

  // await prisma.productCredentials.upsert({
  //   where: { email: 'abd@gmail.com' },
  //   update: {},
  //   create: {
  //     email: 'abd@gmail.com',
  //     licenseKey: 'licensekey1',
  //     isActive: false,
  //     businessId: 1,
  //   },
  // });

  await prisma.productCredentials.upsert({
    where: { email: 'abd@gmail.com' },
    update: {},
    create: {
      email: 'abd@gmail.com',
      licenseKey: 'licensekey1',
      isActive: false,
      businessId: 1,
    },
  });

  await prisma.authUser.upsert({
    where: { email: 'admin@gmail.com' },
    update: {},
    create: {
      email: 'admin@gmail.com',
      pwd: 'abc@12345',
      roleId: 2,
    },
  });

  const country1 = await prisma.country.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'australia',
    },
  });

  await prisma.state.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'new south wales',
      countryId: 1,
    },
  });

  await prisma.state.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      name: 'western australia',
      countryId: 1,
    },
  });

  await prisma.state.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      name: 'victoria',
      countryId: 1,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      holidayName: 'new year',
      holidayDate: 'ISOstring1',
      holidayType: 'mandatory',
      locationId: 1,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      holidayName: 'new year',
      holidayDate: 'ISOstring1',
      holidayType: 'mandatory',
      locationId: 2,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      holidayName: 'new year',
      holidayDate: 'ISOstring1',
      holidayType: 'mandatory',
      locationId: 3,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 4 },
    update: {},
    create: {
      id: 4,
      holidayName: 'christmas',
      holidayDate: 'ISOstring2',
      holidayType: 'mandatory',
      locationId: 1,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 5 },
    update: {},
    create: {
      id: 5,
      holidayName: 'christmas',
      holidayDate: 'ISOstring2',
      holidayType: 'mandatory',
      locationId: 2,
    },
  });

  await prisma.calendarHoliday.upsert({
    where: { id: 6 },
    update: {},
    create: {
      id: 6,
      holidayName: 'christmas',
      holidayDate: 'ISOstring2',
      holidayType: 'optional',
      locationId: 3,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async e => {
    await prisma.$disconnect();
  });
