import { EmploymentStatus, Gender } from '../types';
import type { PersonalData } from '../types';

export const mockPersonalData: PersonalData = {
  avatar: 'https://via.placeholder.com/160/808080/FFFFFF?text=TM',
  name: 'ThaoMy',
  account: {
    displayName: 'ThaoMy',
    userName: '#thaomy00',
    discordId: '849302817492038656',
  },
  employee: {
    fullName: 'Do Thi Thao My',
    dateOfBirth: '03/12/2002',
    gender: Gender.FEMALE,
    hometown: 'Hanoi',
    nationalIdNumber: '2817492036',
    phoneNumber: '0928174920',
    jobTitle: 'UI/UX Designer',
    dateOfJoining: '27/09/2025',
    employmentStatus: [
      EmploymentStatus.FULL_TIME,
      EmploymentStatus.PROBATIONARY,
    ],
  },
};
