#include "../driver.h"

void	ft_putchar(char c);

int	main(int argc, char **argv)
{
	INPUTS("a", "Z", "0", "~");
	for (int i = 0; i < n_in; i++)
		if (in[i][0])
			ft_putchar(in[i][0]);
	ft_putchar('\n');
	return (0);
}
