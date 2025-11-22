
import { Language, Category, TranslationDictionary } from './types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: '1',
    slug: 'all',
    label: {
      [Language.FR]: 'TOUT',
      [Language.EN]: 'ALL',
      [Language.ZH]: '全部'
    }
  },
  {
    id: '2',
    slug: 'ootd',
    label: {
      [Language.FR]: 'STYLE',
      [Language.EN]: 'OOTD',
      [Language.ZH]: '穿搭'
    }
  },
  {
    id: '3',
    slug: 'gaming',
    label: {
      [Language.FR]: 'JEUX',
      [Language.EN]: 'GAMING',
      [Language.ZH]: '游戏'
    }
  },
  {
    id: '4',
    slug: 'art',
    label: {
      [Language.FR]: 'ART',
      [Language.EN]: 'ART',
      [Language.ZH]: '艺术'
    }
  },
  {
    id: '5',
    slug: 'journal',
    label: {
      [Language.FR]: 'LOGS',
      [Language.EN]: 'LOGS',
      [Language.ZH]: '记录'
    }
  }
];

export const UI_LABELS: TranslationDictionary = {
  siteTitle: {
    [Language.FR]: 'ARCHIVES DE Y',
    [Language.EN]: "Y'S ARCHIVES",
    [Language.ZH]: 'Y的个人网站'
  },
  siteSubtitle: {
    [Language.FR]: 'Système Personnel',
    [Language.EN]: 'Personal System',
    [Language.ZH]: '个人终端'
  },
  addPost: {
    [Language.FR]: 'Ajouter',
    [Language.EN]: 'Add Data',
    [Language.ZH]: '录入数据'
  },
  uploadTitle: {
    [Language.FR]: 'Titre',
    [Language.EN]: 'Title',
    [Language.ZH]: '标题'
  },
  uploadDesc: {
    [Language.FR]: 'Description',
    [Language.EN]: 'Description',
    [Language.ZH]: '描述'
  },
  uploadCategory: {
    [Language.FR]: 'Catégorie',
    [Language.EN]: 'Category',
    [Language.ZH]: '分类'
  },
  uploadMedia: {
    [Language.FR]: 'Média',
    [Language.EN]: 'Media Source',
    [Language.ZH]: '媒体源'
  },
  aiGenerate: {
    [Language.FR]: 'IA Analyse',
    [Language.EN]: 'AI Analysis',
    [Language.ZH]: 'AI 解析'
  },
  submit: {
    [Language.FR]: 'Exécuter',
    [Language.EN]: 'Execute',
    [Language.ZH]: '执行'
  },
  cancel: {
    [Language.FR]: 'Avorter',
    [Language.EN]: 'Abort',
    [Language.ZH]: '终止'
  },
  delete: {
    [Language.FR]: 'Supprimer',
    [Language.EN]: 'Purge',
    [Language.ZH]: '抹除'
  },
  loading: {
    [Language.FR]: 'Chargement...',
    [Language.EN]: 'Loading...',
    [Language.ZH]: '加载中...'
  },
  noPosts: {
    [Language.FR]: 'Aucune donnée trouvée.',
    [Language.EN]: 'No data found.',
    [Language.ZH]: '未检索到数据。'
  },
  newCategoryPlaceholder: {
    [Language.FR]: 'Nouveau tag...',
    [Language.EN]: 'New tag...',
    [Language.ZH]: '新标签...'
  },
  adminLogin: {
    [Language.FR]: 'ACCÈS ADMIN',
    [Language.EN]: 'ADMIN ACCESS',
    [Language.ZH]: '管理员权限'
  },
  password: {
    [Language.FR]: 'CODE D\'ACCÈS',
    [Language.EN]: 'ACCESS CODE',
    [Language.ZH]: '访问代码'
  },
  accessDenied: {
    [Language.FR]: 'ACCÈS REFUSÉ',
    [Language.EN]: 'ACCESS DENIED',
    [Language.ZH]: '访问被拒绝'
  },
  logout: {
    [Language.FR]: 'DÉCONNEXION',
    [Language.EN]: 'LOGOUT',
    [Language.ZH]: '登出'
  },
  changeAvatar: {
    [Language.FR]: 'Changer l\'avatar',
    [Language.EN]: 'Change Avatar',
    [Language.ZH]: '更换头像'
  },
  soundSettings: {
    [Language.FR]: 'AUDIO',
    [Language.EN]: 'AUDIO',
    [Language.ZH]: '音效设置'
  },
  soundTypewriter: {
    [Language.FR]: 'Classique',
    [Language.EN]: 'Typewriter',
    [Language.ZH]: '机械打字机'
  },
  soundTech: {
    [Language.FR]: 'Tech',
    [Language.EN]: 'Tech',
    [Language.ZH]: '战术终端'
  },
  soundMagic: {
    [Language.FR]: 'Mystique',
    [Language.EN]: 'Arcane',
    [Language.ZH]: '秘术回响'
  },
  soundMute: {
    [Language.FR]: 'Muet',
    [Language.EN]: 'Mute',
    [Language.ZH]: '静音'
  }
};

export const INITIAL_POSTS = [
  {
    id: 'demo-1',
    title: 'NIGHT_WALK_PROTOCOL',
    description: 'Visualizing the chaos of the modern mind. The city lights flicker like dying neurons.',
    category: 'ootd',
    mediaType: 'image',
    mediaUrl: 'https://picsum.photos/600/800',
    createdAt: Date.now()
  },
  {
    id: 'demo-2',
    title: 'SYSTEM_OVERRIDE',
    description: 'My sanctuary for digital battles. Dark ambience helps with focus.',
    category: 'gaming',
    mediaType: 'image',
    mediaUrl: 'https://picsum.photos/800/600',
    createdAt: Date.now() - 10000
  },
  {
    id: 'demo-3',
    title: 'ABSTRACT_THOUGHTS',
    description: 'The shadows whisper ancient secrets in binary.',
    category: 'art',
    mediaType: 'image',
    mediaUrl: 'https://picsum.photos/700/700',
    createdAt: Date.now() - 20000
  }
];
