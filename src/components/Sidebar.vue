<script setup>
import ArchiveBoxIcon from '@/icons/ArchiveBoxIcon.vue'
import CalendarIcon from '@/icons/CalendarIcon.vue'
import CameraIcon from '@/icons/CameraIcon.vue'
import DoorIcon from '@/icons/DoorIcon.vue'
import GraduationCapIcon from '@/icons/GraduationCapIcon.vue'
import LogoIcon from '@/icons/LogoIcon.vue'
import SettingsIcon from '@/icons/SettingsIcon.vue'
import StudentIcon from '@/icons/StudentIcon.vue'
import UserListIcon from '@/icons/UserListIcon.vue'
import SortIcon from '@/icons/SortIcon.vue'
import { computed } from 'vue'

const props = defineProps({
  collapsed: { type: Boolean, default: false }
})
const emit = defineEmits(['update:collapsed'])

const short = computed(() => props.collapsed)
const toggle = () => emit('update:collapsed', !props.collapsed)
</script>

<template>
  <aside class="aside" :class="{ collapsed: short }">
    <button class="collapse-btn" @click="toggle">
      <SortIcon class="collapse-icon" width="12" :style="{ transform: `rotate(${short ? -90 : 90}deg)` }" />
    </button>

    <div class="sidebar-head">
      <div class="logo">
        <LogoIcon width="46" />
        <span v-if="!short">Сим Центр</span>
      </div>
    </div>

    <nav class="nav">
      <a href="#">
        <CalendarIcon width="24" /><span v-if="!short">Расписание</span>
      </a>
      <a href="#" class="active">
        <GraduationCapIcon width="24" /><span v-if="!short">Учебные сессии</span>
      </a>
      <a href="#">
        <DoorIcon width="24" /><span v-if="!short">Список комнат</span>
      </a>
      <a href="#">
        <StudentIcon width="24" /><span v-if="!short">Пользователи</span>
      </a>
      <a href="#">
        <UserListIcon width="24" /><span v-if="!short">Учебные группы</span>
      </a>
      <a href="#">
        <CameraIcon width="24" /><span v-if="!short">Список устройств</span>
      </a>
      <a href="#">
        <SettingsIcon width="24" /><span v-if="!short">Настройки системы</span>
      </a>
      <a href="#">
        <ArchiveBoxIcon width="24" /><span v-if="!short">Архив</span>
      </a>
    </nav>

    <div class="aside-bottom">
      <div class="user-card" :class="{ compact: short }">
        <div class="user-meta" v-if="!short">
          <div class="user-name">Барнаби Мармадюк</div>
          <div class="user-role">Преподаватель</div>
        </div>
        <div class="user-avatar">БМ</div>
      </div>

      <button type="button" class="nav-row">
        <DoorIcon width="20" />
        <span v-if="!short">Выйти</span>
      </button>

      <div class="lang" :class="{ compact: short }">
        <div class="lang-left">
          <span class="flag ru" />
          <span v-if="!short">Русский</span>
        </div>
        <SortIcon v-if="!short" width="14" />
      </div>

      <div class="version" v-if="!short">Версия 1.02</div>
    </div>
  </aside>
</template>

<style lang="scss">
.aside {
  position: relative;
  width: 274px;
  min-width: 274px;
  background: var(--panel);
  border-right: 1px solid var(--line);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 100%;
  transition: width .25s ease;

  &.collapsed {
    width: 72px;
    min-width: 72px;
  }
}

.collapse-btn {
  position: absolute;
  top: 22px;
  right: -14px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--sc_base-1);
  box-shadow: 0 6px 16px rgba(31, 36, 48, .12);
  display: grid;
  place-items: center;
  padding: 0;
  cursor: pointer;

}

.collapse-icon {
  transition: transform .25s ease, opacity .2s ease;
  color: var(--sc_base-6);
}

.nav {
  font-weight: 800;
  font-size: 15px;
  line-height: 24px;
}

.sidebar-head {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.logo {
  display: flex;
  gap: 14px;
  align-items: center;
  font-weight: 600;
}

.logo span {
  font-weight: 800;
  font-size: 24px;
  line-height: 28px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
  margin-bottom: auto;
}

.nav a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 16px;
  color: var(--text);
  text-decoration: none;
}

.active {
  background-color: var(--sc_base-7);
}

.active span {
  color: var(--sc_base-6);
}

.aside-bottom {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  border-radius: 16px;
  padding: 12px;
  box-shadow: 0 10px 24px rgba(31, 36, 48, 0.08);
  border: 1px solid #eef1f6;

  &.compact {
    padding: 0px;
    border: none;
    justify-content: center;
  }
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #2f5fd1;
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
}

.user-meta {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 700;
  color: #1f2430;
}

.user-role {
  font-size: 12px;
  color: #7a859a;
}

.nav-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #e7e9ef;
  background: #fff;
  color: var(--text);
  cursor: pointer;
}

.lang {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 44px;
  padding: 0 12px;
  background: #fff;
  border: 1px solid #e7e9ef;
  border-radius: 12px;

  &.compact {
    justify-content: center;
    padding: 0;
    width: 44px;
    height: 44px;
  }
}

.lang-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.flag {
  width: 24px;
  height: 16px;
  border-radius: 3px;
  border: 1px solid #e4e7ee;
  display: inline-block;
}

.flag.ru {
  background: linear-gradient(#fff 0 33%, #2f5fd1 33% 66%, #d32d2d 66% 100%);
}

.version {
  font-size: 12px;
  color: #98a1b3;
  padding-left: 4px;
}
</style>
