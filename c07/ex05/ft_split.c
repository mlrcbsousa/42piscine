/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_split.c                                         :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/18 05:10:31 by msousa            #+#    #+#             */
/*   Updated: 2021/01/19 07:53:21 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <stdlib.h>

int	in_charset(char c, char *charset)
{
	while (*charset)
		if (*charset++ == c)
			return (1);
	return (0);
}

int	count_words(char *str, char *charset)
{
	int	count;

	count = 0;
	while (*str)
	{
		while (*str && in_charset(*str, charset))
			str++;
		if (*str)
			count++;
		while (*str && !in_charset(*str, charset))
			str++;
	}
	return (count);
}

char	*word_dup(char *str, char *charset)
{
	int		length;
	char	*word;
	int		i;

	length = 0;
	while (str[length] && !in_charset(str[length], charset))
		length++;
	word = malloc(length + 1);
	if (!word)
		return (0);
	i = -1;
	while (++i < length)
		word[i] = str[i];
	word[i] = '\0';
	return (word);
}

char	**ft_split(char *str, char *charset)
{
	char	**words;
	int		i;

	words = malloc(sizeof(char *) * (count_words(str, charset) + 1));
	if (!words)
		return (0);
	i = 0;
	while (*str)
	{
		while (*str && in_charset(*str, charset))
			str++;
		if (*str)
			words[i++] = word_dup(str, charset);
		while (*str && !in_charset(*str, charset))
			str++;
	}
	words[i] = 0;
	return (words);
}
