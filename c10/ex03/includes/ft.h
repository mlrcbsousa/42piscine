/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft.h                                               :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: manuel <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/25 22:37:45 by manuel            #+#    #+#             */
/*   Updated: 2021/02/04 23:37:31 by manuel           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#ifndef FT_H
# define FT_H

# include <unistd.h>
# include <fcntl.h>
# include <errno.h>
# include <libgen.h>
# include <string.h>
# include "ft_boolean.h"

# define BUF_SIZE 28672

# define STDIN 0
# define STDOUT 1
# define STDERR 2

# define HEX "0123456789abcdef"

/*
** One stream across every file: a line is printed once it has 16 bytes, and
** a line equal to the one before it is printed as a single "*".
*/
struct	s_app
{
	char			*name;
	t_bool			cflag;
	t_bool			error;
	long			offset;
	unsigned char	line[16];
	int				len;
	unsigned char	prev[16];
	t_bool			have_prev;
	t_bool			starred;
};

typedef struct s_app	t_app;

void	ft_putchar(char c);
void	ft_putstr(char *str);
void	ft_puterr(char *err);
void	ft_display_file(t_app *self, char *filepath);
void	ft_stdin(t_app *self);
void	put_hex(int digits, long nbr);
void	feed(t_app *self, char *buf, int size);
void	finish(t_app *self);
void	print_line(t_app *self);

#endif
