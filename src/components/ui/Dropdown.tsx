import { useTheme } from '@/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface DropdownOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
}

interface DropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function Dropdown({
  options,
  selectedValue,
  onSelect,
  placeholder = 'Seçiniz',
  disabled = false,
}: DropdownProps) {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(option => option.value === selectedValue);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
  };

  return (
    <>
      <TouchableOpacity
        style={[
          styles.dropdown,
          {
            backgroundColor: theme.colors.inputBackground,
            borderColor: theme.colors.border,
          },
          disabled && { opacity: 0.5 }
        ]}
        onPress={() => !disabled && setIsOpen(true)}
        disabled={disabled}
      >
        <View style={styles.dropdownContent}>
          {selectedOption ? (
            <View style={styles.selectedOption}>
              {selectedOption.icon && (
                <Ionicons
                  name={selectedOption.icon as any}
                  size={20}
                  color={theme.colors.primary}
                  style={styles.optionIcon}
                />
              )}
              <View style={styles.optionText}>
                <Text style={[styles.optionLabel, { color: theme.colors.text }]}>
                  {selectedOption.label}
                </Text>
                {selectedOption.description && (
                  <Text style={[styles.optionDescription, { color: theme.colors.textMuted }]}>
                    {selectedOption.description}
                  </Text>
                )}
              </View>
            </View>
          ) : (
            <Text style={[styles.placeholder, { color: theme.colors.textMuted }]}>
              {placeholder}
            </Text>
          )}
          <Ionicons
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={theme.colors.textMuted}
          />
        </View>
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: theme.colors.border }]}>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                Seçim Yapın
              </Text>
              <TouchableOpacity
                onPress={() => setIsOpen(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={theme.colors.textMuted} />
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    {
                      backgroundColor: selectedValue === item.value 
                        ? theme.colors.primary + '20' 
                        : 'transparent',
                    },
                    selectedValue === item.value && {
                      borderLeftColor: theme.colors.primary,
                      borderLeftWidth: 3,
                    }
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <View style={styles.optionContent}>
                    {item.icon && (
                      <Ionicons
                        name={item.icon as any}
                        size={20}
                        color={selectedValue === item.value ? theme.colors.primary : theme.colors.textMuted}
                        style={styles.optionIcon}
                      />
                    )}
                    <View style={styles.optionText}>
                      <Text style={[
                        styles.optionLabel,
                        { 
                          color: selectedValue === item.value ? theme.colors.primary : theme.colors.text,
                          fontWeight: selectedValue === item.value ? '600' : '400'
                        }
                      ]}>
                        {item.label}
                      </Text>
                      {item.description && (
                        <Text style={[styles.optionDescription, { color: theme.colors.textMuted }]}>
                          {item.description}
                        </Text>
                      )}
                    </View>
                    {selectedValue === item.value && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={theme.colors.primary}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 56,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    marginRight: 12,
  },
  optionText: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  optionDescription: {
    fontSize: 12,
    marginTop: 2,
  },
  placeholder: {
    fontSize: 16,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '70%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  optionItem: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
});
