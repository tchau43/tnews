import React from 'react';

const ModalAuthentication = () => {
  return (
    <>
      <Box
        position='absolute'
        top={0}
        right={0}
        bottom={0}
        left={0}
        backgroundColor={colors.overlay}
        zIndex={100}
        onPress={() => setShowModalLogin(false)}
      />

      <Box
        position='absolute'
        top={0}
        right={0}
        bottom={0}
        left={0}
        zIndex={200}
        alignItems='center'
        justifyContent='center'
        pointerEvents='box-none'
      >
        <Box
          padding={24}
          borderRadius={16}
          backgroundColor={colors.surface}
          w={300}
          minH={220}
          gap={12}
          justifyContent='center'
          alignItems='center'
        >
          <NewsDetailText
            fontSize={20}
            fontWeight='bold'
            align='center'
            color={colors.text}
          >
            Unlock more features
          </NewsDetailText>
          <NewsDetailText
            color={colors.textSecondary}
            fontSize={16}
            align='center'
          >
            To access this feature, please sign in to your account
          </NewsDetailText>

          <Box w='100%' mt={8} gap={12}>
            <Button text='Sign in' />
            <Button
              variant='secondary'
              text='Maybe later'
              onPress={() => setShowModalLogin(false)}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ModalAuthentication;
