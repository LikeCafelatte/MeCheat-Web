import api from './api'

/**
 * 사기꾼 조회 서비스
 */
export const scammerService = {
  /**
   * 통합 검색
   * @param {string} query - 검색어
   */
  search: async (query) => {
    try {
      const response = await api.get(`/scammer/search?query=${encodeURIComponent(query)}`)
      return response.data
    } catch (error) {
      console.error('통합 검색 실패:', error)
      throw error
    }
  },

  /**
   * 게임 ID로 검색
   * @param {string} gameId
   */
  searchByGameId: async (gameId) => {
    try {
      const response = await api.get(`/scammer/gameId/${encodeURIComponent(gameId)}`)
      return response.data
    } catch (error) {
      console.error('게임 ID 검색 실패:', error)
      throw error
    }
  },

  /**
   * Discord ID로 검색
   * @param {string} discordId
   */
  searchByDiscordId: async (discordId) => {
    try {
      const response = await api.get(`/scammer/discordId/${encodeURIComponent(discordId)}`)
      return response.data
    } catch (error) {
      console.error('Discord ID 검색 실패:', error)
      throw error
    }
  },

  /**
   * 전화번호로 검색
   * @param {string} phoneNumber
   */
  searchByPhone: async (phoneNumber) => {
    try {
      const response = await api.get(`/scammer/phone/${encodeURIComponent(phoneNumber)}`)
      return response.data
    } catch (error) {
      console.error('전화번호 검색 실패:', error)
      throw error
    }
  },

  /**
   * 이름으로 검색
   * @param {string} name
   */
  searchByName: async (name) => {
    try {
      const response = await api.get(`/scammer/name/${encodeURIComponent(name)}`)
      return response.data
    } catch (error) {
      console.error('이름 검색 실패:', error)
      throw error
    }
  },

  /**
   * 계좌번호로 검색
   * @param {string} account
   */
  searchByAccount: async (account) => {
    try {
      const response = await api.get(`/scammer/account/${encodeURIComponent(account)}`)
      return response.data
    } catch (error) {
      console.error('계좌번호 검색 실패:', error)
      throw error
    }
  },

  /**
   * 통계 조회
   */
  getStats: async () => {
    try {
      const response = await api.get('/scammer/stats')
      return response.data
    } catch (error) {
      console.error('통계 조회 실패:', error)
      throw error
    }
  },

  /**
   * 사기꾼 신고 (향후 구현)
   * @param {Object} scammerData
   */
  reportScammer: async (scammerData) => {
    try {
      const response = await api.post('/scammer/report', scammerData)
      return response.data
    } catch (error) {
      console.error('사기꾼 신고 실패:', error)
      throw error
    }
  },

  /**
   * 피해 사례 신고 (향후 구현)
   * @param {Object} victimData
   */
  reportVictim: async (victimData) => {
    try {
      const response = await api.post('/scammer/victim-report', victimData)
      return response.data
    } catch (error) {
      console.error('피해 사례 신고 실패:', error)
      throw error
    }
  }
}

export default scammerService
