// import React, { useState, useEffect } from 'react';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { useTheme } from '@react-navigation/native';
// import { Box } from '@/components/common/Layout/Box';
// import { Header } from '@/components/common/Header/Header';
// import { useTranslation } from 'react-i18next';
// import { useUpdateOvertimeRequest } from '@/features/overtime/hooks/useUpdateOvertimeRequest';
// import useGetOvertimeRequest from '@/features/overtime/hooks/useGetOvertimeRequest';
// import dayjs from '@/lib/dayjs';
// import GreenSuccess from '@/assets/icons/svg/GreenSuccess';
// import SimpleModal from '@/components/modal/SimpleModal';
// import OTRequestForm, { type OTFormValues } from '@/features/overtime/components/OTRequestForm';

// export default function EditOTRequestScreen() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { t } = useTranslation('overtime');
//   const params = useLocalSearchParams<{ id: string }>();

//   const [backendError, setBackendError] = useState<string | null>(null);
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [initialValues, setInitialValues] = useState<Partial<OTFormValues>>({});

//   const editingId = params?.id ? String(params.id) : '';

//   const {
//     data: overtimeRequest,
//     isLoading: isLoadingRequest,
//     error: loadError,
//   } = useGetOvertimeRequest(editingId, !!editingId);

//   const {
//     mutateAsync: updateOvertimeRequest,
//     isPending: isUpdatingOvertimeRequest,
//   } = useUpdateOvertimeRequest();

//   // Set initial values when data is loaded
//   useEffect(() => {
//     if (overtimeRequest?.data) {
//       const otData = overtimeRequest.data;
//       setInitialValues({
//         fromDateTime: new Date(otData.startDateTime),
//         toDateTime: new Date(otData.endDateTime),
//         reason: otData.reason,
//       });
//     }
//   }, [overtimeRequest]);

//   const handleSubmit = async (values: OTFormValues) => {
//     if (!values.fromDateTime || !values.toDateTime || !editingId) return;
//     setBackendError(null);

//     try {
//       const formattedStart = dayjs(values.fromDateTime).format(
//         'YYYY-MM-DD HH:mm',
//       );
//       const formattedEnd = dayjs(values.toDateTime).format('YYYY-MM-DD HH:mm');

//       const payload = {
//         startDateTime: formattedStart,
//         endDateTime: formattedEnd,
//         reason: values.reason,
//       };

//       await updateOvertimeRequest({ id: editingId, data: payload });
//       setShowSuccessModal(true);
//     } catch (error: any) {
//       const errorMessage = error?.message || t('submitError');
//       setBackendError(errorMessage);
//     }
//   };

//   // Show loading state while fetching data
//   if (isLoadingRequest) {
//     return (
//       <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
//         <Header
//           title={t('title.editOTRequest', { defaultValue: 'Edit OT Request' })}
//           backgroundColor={colors.background}
//         />
//         {/* You can add a loading spinner here */}
//       </Box>
//     );
//   }

//   // Show error state if failed to load
//   if (loadError || !overtimeRequest?.data) {
//     return (
//       <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
//         <Header
//           title={t('title.editOTRequest', { defaultValue: 'Edit OT Request' })}
//           backgroundColor={colors.background}
//         />
//         {/* You can add an error message here */}
//       </Box>
//     );
//   }

//   return (
//     <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
//       {/* header */}
//       <Header
//         title={t('title.editOTRequest', { defaultValue: 'Edit OT Request' })}
//         backgroundColor={colors.background}
//       />

//       {/* form */}
//       <OTRequestForm
//         isEditMode={true}
//         initialValues={initialValues}
//         onSubmit={handleSubmit}
//         isLoading={isUpdatingOvertimeRequest}
//         backendError={backendError}
//         onErrorChange={setBackendError}
//       />

//       {/* success modal */}
//       <SimpleModal
//         header={t('submitSuccessHeader', {
//           defaultValue: 'Form Submitted Successfully',
//         })}
//         visible={showSuccessModal}
//         handleClose={() => setShowSuccessModal(false)}
//         handlePressButton={() => {
//           setShowSuccessModal(false);
//           // router.replace('/internal/overtime/otRequestHistory');
//         }}
//         buttonText={t('viewSubmissionHistory', {
//           defaultValue: 'View Submission History',
//         })}
//         secondaryButtonText={t('backToHome', {
//           defaultValue: 'Back to Home',
//         })}
//         onPressSecondaryButton={() => {
//           setShowSuccessModal(false);
//           router.replace('/internal/(tabs)/home');
//         }}
//         contentText={t('submitSuccessContent', {
//           defaultValue: 'Your information has been received.',
//         })}
//         primaryButtonProps={{}}
//         headerIcon={
//           <Box
//             width={80}
//             height={80}
//             borderRadius={80}
//             alignItems='center'
//             justifyContent='center'
//             borderColor={colors.palette.success[100]}
//             bgColor={colors.palette.success[0]}
//             borderWidth={2}
//           >
//             <GreenSuccess size={33.33} color={colors.palette.success[100]} />
//           </Box>
//         }
//       />
//     </Box>
//   );
// }
