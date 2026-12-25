import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const completed = task.completed === 1;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Pressable
          style={[
            styles.checkbox,
            completed && styles.checked,
          ]}
          onPress={() => onToggle(task)}
        >
          <Text style={styles.checkText}>
            {completed ? '✓' : ''}
          </Text>
        </Pressable>

        <Text
          style={[
            styles.title,
            completed && styles.completed,
          ]}
        >
          {task.title}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.editButton}
          onPress={() => onEdit(task)}
        >
          <Text style={styles.editText}>Sửa</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete(task)}
        >
          <Text style={styles.deleteText}>Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#6366F1',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    backgroundColor: '#6366F1',
  },
  checkText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#1E293B',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 14,
  },
  editButton: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editText: {
    color: '#4338CA',
    fontWeight: '600',
  },
  deleteText: {
    color: '#DC2626',
    fontWeight: '600',
  },
});