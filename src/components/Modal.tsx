// ============================================
// IRONYARD - Modal System
// ============================================

import React, { createContext, useContext, useState, useCallback } from 'react';
import { View, StyleSheet, Modal as RNModal, Pressable, Animated } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ModalProps {
  id: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayPress?: boolean;
  showHandle?: boolean;
}

interface ModalContextType {
  modals: ModalProps[];
  openModal: (modal: Omit<ModalProps, 'id'> & { id?: string }) => string;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
}

const ModalContext = createContext<ModalContextType | null>(null);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [modals, setModals] = useState<ModalProps[]>([]);

  const openModal = useCallback((modal: Omit<ModalProps, 'id'> & { id?: string }) => {
    const id = modal.id || `modal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newModal = { ...modal, id } as ModalProps;
    setModals((prev) => [...prev, newModal]);
    return id;
  }, []);

  const closeModal = useCallback((id: string) => {
    setModals((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
  }, []);

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal, closeAllModals }}>
      {children}
      <ModalStack modals={modals} onClose={closeModal} />
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

const ModalStack = ({ modals, onClose }: { modals: ModalProps[]; onClose: (id: string) => void }) => {
  if (modals.length === 0) return null;

  // Only render the top modal
  const modal = modals[modals.length - 1];

  return <ModalView modal={modal} onClose={onClose} />;
};

const ModalView = ({ modal, onClose }: { modal: ModalProps; onClose: (id: string) => void }) => {
  const [anim] = React.useState(new Animated.Value(0));
  const { colors, spacing, radius, shadows } = useTheme();

  const isFullScreen = modal.size === 'full';
  const modalMaxSize = isFullScreen ? '95%' : (modal.size === 'sm' ? '60%' : modal.size === 'lg' ? '80%' : modal.size === 'xl' ? '85%' : '70%');
  const modalMaxWidth = isFullScreen ? undefined : (modal.size === 'sm' ? 320 : modal.size === 'lg' ? 560 : modal.size === 'xl' ? 720 : 400);

  React.useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, []);

  const close = () => {
    Animated.timing(anim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    }).start(() => {
      onClose(modal.id);
    });
  };

  const overlayOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  const scale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });

  return (
    <RNModal
      visible={true}
      transparent={true}
      animationType="none"
      onRequestClose={modal.closeOnOverlayPress !== false ? close : undefined}
    >
      <Pressable onPress={modal.closeOnOverlayPress !== false ? close : undefined} style={styles.overlay}>
        <Animated.View style={[styles.overlayAnimated, { opacity: overlayOpacity }]} />
      </Pressable>
      <Animated.View
        style={[
          styles.modalContainer,
          { transform: [{ scale }] },
        ]}
      >
        <View
          style={[
            styles.modal,
            {
              backgroundColor: colors.card,
              borderRadius: radius.xl,
              width: '100%',
              maxWidth: modalMaxWidth,
              maxHeight: modalMaxSize,
              ...shadows.xl,
            },
          ]}
        >
          {modal.showHandle && (
            <View style={styles.handleWrapper}>
              <View style={styles.handle} />
            </View>
          )}
          <View style={styles.modalContent}>{modal.children}</View>
        </View>
      </Animated.View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  overlayAnimated: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  modalContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    overflow: 'hidden',
  },
  handleWrapper: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#444',
  },
  modalContent: {
    paddingBottom: 16,
  },
});